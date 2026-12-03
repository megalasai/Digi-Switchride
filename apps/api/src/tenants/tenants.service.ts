import { BadRequestException, ConflictException, Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { Connection, Model } from 'mongoose';
import { Tenant, TenantDocument } from '../schemas/tenant.schema';
import { AdminUser, AdminUserDocument } from '../schemas/admin.schema';
import { runWithoutTenant } from '../common/tenant-als';
import { displayProductName, PARENT_COMPANY_NAME, PARENT_COMPANY_SLUG, PRODUCT_NAME } from '@digi-switchride/shared';
import { findByEitherId } from '../common/mongo-id';

export const DEFAULT_TENANT_SLUG = 'digi-switchride';
export { PARENT_COMPANY_SLUG };

export const HELLOEVEEZ_SLUG = 'helloeveez';
export const HELLOEVEEZ_LEGACY_SLUGS = ['https-helloeveez-com', 'helloeveez-com', 'www-helloeveez-com', 'https-www-helloeveez-com'];

const TENANT_COLLECTIONS = [
  'vehicles',
  'rental_hubs',
  'iot_devices',
  'admin_users',
  'branding',
  'customers',
  'bookings',
  'rides',
  'payments',
  'promotions',
  'support_tickets',
  'rental_plans',
  'wallet_transactions',
  'vehicle_events',
  'kyc_submissions',
  'otp_records',
  'refresh_tokens',
  'charging_stations',
  'notifications',
  'app_notifications',
  'admin_alerts',
  'feedback',
  'agreements',
  'breakdowns',
  'service_centres',
  'service_slots',
  'service_requests',
  'service_appointments',
  'audit_logs',
  'payment_gateways',
  'gps_integrations',
  'gps_track_points',
  'tracking_partner_tenants',
  'tracking_partner_assets',
];

@Injectable()
export class TenantsService implements OnModuleInit {
  private defaultId: string | null = null;

  constructor(
    @InjectModel(Tenant.name) private tenantModel: Model<TenantDocument>,
    @InjectModel(AdminUser.name) private adminModel: Model<AdminUserDocument>,
    @InjectConnection() private connection: Connection,
  ) {}

  async onModuleInit() {
    await this.ensureParentCompany();
    const tenant = await this.ensureDefaultTenant();
    this.defaultId = tenant._id.toString();
    void this.backfill(this.defaultId).catch((error) =>
      Logger.warn(`Tenant backfill skipped: ${error instanceof Error ? error.message : error}`, TenantsService.name),
    );
    void this.ensureHelloeveezSlug().catch((error) =>
      Logger.warn(`Helloeveez slug migrate skipped: ${error instanceof Error ? error.message : error}`, TenantsService.name),
    );
  }

  async ensureParentCompany() {
    let parent = await this.tenantModel.findOne({ slug: PARENT_COMPANY_SLUG });
    if (!parent) {
      parent = await this.tenantModel.create({
        slug: PARENT_COMPANY_SLUG,
        name: PARENT_COMPANY_NAME,
        status: 'Active',
        isDefault: false,
        kind: 'Parent',
        contactEmail: 'hello@fleetel.com',
        notes: 'Platform operator. Customer companies are tenants of MoventraX.',
      });
    } else {
      if (parent.kind !== 'Parent' || parent.name !== PARENT_COMPANY_NAME) {
        await this.tenantModel.collection.updateOne(
          { slug: PARENT_COMPANY_SLUG },
          { $set: { kind: 'Parent', name: PARENT_COMPANY_NAME } },
        );
        parent.kind = 'Parent';
        parent.name = PARENT_COMPANY_NAME;
      }
    }
    await this.tenantModel.updateMany({ slug: { $ne: PARENT_COMPANY_SLUG }, $or: [{ kind: { $exists: false } }, { kind: null }] }, { $set: { kind: 'Tenant' } });
    return parent;
  }

  async ensureDefaultTenant() {
    let tenant = await this.tenantModel.findOne({ slug: DEFAULT_TENANT_SLUG });
    if (!tenant) {
      tenant = await this.tenantModel.create({
        slug: DEFAULT_TENANT_SLUG,
        name: PRODUCT_NAME,
        status: 'Active',
        isDefault: true,
        kind: 'Tenant',
        contactEmail: 'admin@digiswitchride.com',
        notes: 'Sample tenant on the MoventraX product.',
      });
    } else {
      const set: Record<string, unknown> = {};
      if (!tenant.kind) set.kind = 'Tenant';
      if (displayProductName(tenant.name) !== tenant.name) set.name = PRODUCT_NAME;
      if (Object.keys(set).length) {
        await this.tenantModel.collection.updateOne({ slug: DEFAULT_TENANT_SLUG }, { $set: set });
        Object.assign(tenant, set);
      }
    }
    return tenant;
  }

  defaultTenantId() {
    return this.defaultId;
  }

  async findById(id: string) {
    const tenant = await findByEitherId(this.tenantModel, id);
    if (!tenant) throw new NotFoundException('Tenant not found');
    return tenant;
  }

  async findBySlug(slug: string) {
    const normalized = slug.trim().toLowerCase();
    return this.tenantModel.findOne({
      status: 'Active',
      $or: [{ slug: normalized }, { slugAliases: normalized }],
    });
  }

  async resolveTenantId(slugOrId?: string | null) {
    if (slugOrId) {
      if (/^[a-f0-9]{24}$/i.test(slugOrId)) {
        const byId = await findByEitherId(this.tenantModel, slugOrId);
        if (byId && byId.status === 'Active') return byId._id.toString();
      }
      const bySlug = await this.findBySlug(slugOrId);
      if (bySlug) return bySlug._id.toString();
    }
    const fallback = await this.ensureDefaultTenant();
    return fallback._id.toString();
  }

  async list() {
    const items = await this.tenantModel.find().sort({ kind: 1, isDefault: -1, name: 1 });
    return items.map((t) => this.toTenant(t));
  }

  async listCustomers() {
    const items = await this.tenantModel
      .find({ kind: { $ne: 'Parent' }, status: 'Active' })
      .sort({ isDefault: -1, name: 1 });
    return items.map((t) => this.toTenant(t));
  }

  async namesByIds(ids: string[]) {
    const unique = [...new Set(ids.filter(Boolean))];
    const map: Record<string, string> = {};
    if (!unique.length) return map;
    const items = await this.tenantModel.find();
    for (const tenant of items) {
      const row = this.toTenant(tenant);
      map[row.id] = row.name;
    }
    return map;
  }

  async findCustomerMatching(hints: string[]) {
    const needles = hints.map((hint) => hint.toLowerCase().replace(/[^a-z0-9]/g, '')).filter(Boolean);
    if (!needles.length) return null;
    const items = await this.tenantModel.find({ kind: { $ne: 'Parent' } });
    const ranked = items
      .map((tenant) => {
        const blob = `${tenant.name} ${tenant.slug} ${(tenant.slugAliases ?? []).join(' ')} ${tenant.contactEmail ?? ''} ${tenant._id.toString()}`
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '');
        const score = needles.reduce((sum, needle) => sum + (blob.includes(needle) || needle.includes(blob) ? needle.length : 0), 0);
        return { tenant, score };
      })
      .filter((row) => row.score > 0)
      .sort((a, b) => b.score - a.score);
    return ranked[0] ? this.toTenant(ranked[0].tenant) : null;
  }

  isParent(tenant: { kind?: string; slug?: string }) {
    return tenant.kind === 'Parent' || tenant.slug === PARENT_COMPANY_SLUG;
  }

  async create(data: { name: string; slug: string; contactEmail?: string; notes?: string }) {
    const slug = this.normalizeSlug(data.slug);
    if (slug === PARENT_COMPANY_SLUG) throw new BadRequestException('MoventraX is the parent company and cannot be created as a tenant');
    const existing = await this.tenantModel.findOne({ $or: [{ slug }, { slugAliases: slug }] });
    if (existing) throw new ConflictException('Tenant slug already exists');
    const tenant = await this.tenantModel.create({
      name: data.name.trim(),
      slug,
      contactEmail: data.contactEmail?.trim().toLowerCase(),
      notes: data.notes?.trim(),
      status: 'Active',
      isDefault: false,
      kind: 'Tenant',
    });
    return this.toTenant(tenant);
  }

  async peek(id: string) {
    return findByEitherId(this.tenantModel, id);
  }

  async update(
    id: string,
    data: { name?: string; slug?: string; contactEmail?: string; status?: 'Active' | 'Suspended' | 'Archived'; notes?: string },
  ) {
    let tenant = await this.findById(id);
    if (data.slug != null && data.slug.trim() && data.slug.trim().toLowerCase() !== tenant.slug) {
      await this.renameSlug(id, data.slug);
      tenant = await this.findById(id);
    }
    if (data.name != null) tenant.name = data.name.trim();
    if (data.contactEmail != null) tenant.contactEmail = data.contactEmail.trim().toLowerCase();
    if (data.notes != null) tenant.notes = data.notes.trim();
    if (data.status != null) {
      if (this.isParent(tenant) || tenant.isDefault) {
        if (data.status === 'Suspended') {
          throw new BadRequestException('MoventraX (parent) and the default tenant cannot be suspended');
        }
      }
      tenant.status = data.status;
    }
    try {
      await tenant.save();
    } catch (err) {
      if (!err || typeof err !== 'object' || (err as { name?: string }).name !== 'DocumentNotFoundError') throw err;
      await this.tenantModel.collection.updateOne(
        { slug: tenant.slug },
        {
          $set: {
            name: tenant.name,
            contactEmail: tenant.contactEmail,
            notes: tenant.notes,
            status: tenant.status,
          },
        },
      );
    }
    return this.toTenant(tenant);
  }

  async remove(id: string) {
    const tenant = await this.findById(id);
    if (this.isParent(tenant)) throw new BadRequestException('The parent company cannot be deleted');
    if (tenant.isDefault) throw new BadRequestException('The default tenant cannot be archived');
    tenant.status = 'Archived';
    try {
      await tenant.save();
    } catch (err) {
      if (!err || typeof err !== 'object' || (err as { name?: string }).name !== 'DocumentNotFoundError') throw err;
      await this.tenantModel.collection.updateOne({ slug: tenant.slug }, { $set: { status: 'Archived' } });
    }
    return { archived: true, id: tenant._id.toString(), status: 'Archived' as const };
  }

  toTenant(tenant: TenantDocument) {
    return {
      id: tenant._id.toString(),
      slug: tenant.slug,
      slugAliases: tenant.slugAliases ?? [],
      name: displayProductName(tenant.name),
      contactEmail: tenant.contactEmail,
      status: tenant.status,
      isDefault: tenant.isDefault,
      kind: tenant.kind === 'Parent' ? 'Parent' : 'Tenant',
      notes: tenant.notes,
      createdAt: (tenant as { createdAt?: Date }).createdAt,
    };
  }

  async renameSlug(id: string, nextSlug: string) {
    const tenant = await this.findById(id);
    const slug = this.normalizeSlug(nextSlug);
    if (slug === PARENT_COMPANY_SLUG) throw new BadRequestException('That slug is reserved');
    if (slug === tenant.slug) return this.toTenant(tenant);
    const clash = await this.tenantModel.findOne({
      _id: { $ne: tenant._id },
      $or: [{ slug }, { slugAliases: slug }],
    });
    if (clash) throw new ConflictException('Tenant slug already exists');
    const previous = tenant.slug;
    await this.tenantModel.collection.updateOne(
      { _id: tenant._id },
      { $set: { slug }, $addToSet: { slugAliases: previous } },
    );
    tenant.slug = slug;
    tenant.slugAliases = [...new Set([...(tenant.slugAliases ?? []), previous])];
    return this.toTenant(tenant);
  }

  async ensureHelloeveezSlug() {
    await runWithoutTenant(async () => {
      const targetSlug = HELLOEVEEZ_SLUG;
      const legacy = HELLOEVEEZ_LEGACY_SLUGS;
      const bySlug = async (value: string) =>
        this.tenantModel.collection.findOne({
          $or: [{ slug: value }, { slugAliases: value }],
        });

      const oldDoc = await (async () => {
        for (const slug of legacy) {
          const found = await bySlug(slug);
          if (found) return found;
        }
        return null;
      })();
      const newDoc = await bySlug(targetSlug);

      if (!oldDoc && !newDoc) return;

      if (newDoc && !oldDoc) {
        await this.tenantModel.collection.updateOne(
          { _id: newDoc._id },
          { $addToSet: { slugAliases: { $each: legacy } } },
        );
        return;
      }

      if (oldDoc && !newDoc) {
        await this.tenantModel.collection.updateOne(
          { _id: oldDoc._id },
          {
            $set: { slug: targetSlug, kind: oldDoc.kind === 'Parent' ? oldDoc.kind : 'Tenant' },
            $addToSet: { slugAliases: { $each: [String(oldDoc.slug), ...legacy] } },
          },
        );
        return;
      }

      if (!oldDoc || !newDoc) return;
      if (String(oldDoc._id) === String(newDoc._id)) {
        await this.tenantModel.collection.updateOne(
          { _id: newDoc._id },
          { $set: { slug: targetSlug }, $addToSet: { slugAliases: { $each: [String(oldDoc.slug), ...legacy] } } },
        );
        return;
      }

      const oldCount = await this.countTenantRows(String(oldDoc._id));
      const newCount = await this.countTenantRows(String(newDoc._id));
      const keepOld = newCount === 0 || oldCount >= newCount;
      const keep = keepOld ? oldDoc : newDoc;
      const drop = keepOld ? newDoc : oldDoc;
      await this.reassignTenantDocuments(String(drop._id), String(keep._id));
      await this.tenantModel.collection.updateOne(
        { _id: drop._id },
        {
          $set: {
            slug: `archived-${String(drop.slug)}-${String(drop._id).slice(-6)}`,
            status: 'Archived',
            notes: `${drop.notes ?? ''} Merged into ${targetSlug}; previous slug ${drop.slug}`.trim(),
          },
        },
      );
      await this.tenantModel.collection.updateOne(
        { _id: keep._id },
        {
          $set: { slug: targetSlug, status: 'Active', kind: keep.kind === 'Parent' ? keep.kind : 'Tenant' },
          $addToSet: { slugAliases: { $each: [String(oldDoc.slug), String(newDoc.slug), ...legacy] } },
        },
      );
    });
  }

  private async countTenantRows(tenantId: string) {
    let total = 0;
    for (const name of TENANT_COLLECTIONS) {
      try {
        total += await this.connection.collection(name).countDocuments({ tenantId: { $in: [tenantId] } });
      } catch {
        /* missing collection */
      }
    }
    return total;
  }

  private async reassignTenantDocuments(fromId: string, toId: string) {
    if (fromId === toId) return;
    for (const name of TENANT_COLLECTIONS) {
      try {
        await this.connection.collection(name).updateMany({ tenantId: fromId }, { $set: { tenantId: toId } });
      } catch {
        /* missing collection */
      }
    }
  }

  private normalizeSlug(value: string) {
    const slug = value.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
    if (slug.length < 2) throw new BadRequestException('Enter a slug like acme-fleet');
    return slug;
  }

  private async backfill(tenantId: string) {
    await runWithoutTenant(async () => {
      for (const name of TENANT_COLLECTIONS) {
        try {
          await this.connection.collection(name).updateMany({ tenantId: { $exists: false } }, { $set: { tenantId } });
        } catch {
          /* collection may not exist yet */
        }
      }
      await this.dropLegacyUnique('vehicles', 'registrationNumber_1');
      await this.dropLegacyUnique('customers', 'username_1');
      await this.dropLegacyUnique('customers', 'phone_1');
      await this.dropLegacyUnique('customers', 'referralCode_1');
      await this.dropLegacyUnique('customers', 'email_1');
      await this.dropLegacyUnique('admin_users', 'email_1');
    });
  }

  private async dropLegacyUnique(collection: string, indexName: string) {
    try {
      await this.connection.collection(collection).dropIndex(indexName);
    } catch {
      /* index may already be gone */
    }
  }
}
