import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/switchride";
const dbName = process.env.MONGODB_DB || "switchride";
const TARGET = "helloeveez";
const LEGACY = ["https-helloeveez-com", "helloeveez-com", "www-helloeveez-com", "https-www-helloeveez-com"];

const TENANT_COLLECTIONS = [
  "vehicles",
  "rental_hubs",
  "iot_devices",
  "admin_users",
  "branding",
  "customers",
  "bookings",
  "rides",
  "payments",
  "promotions",
  "support_tickets",
  "rental_plans",
  "wallet_transactions",
  "vehicle_events",
  "kyc_submissions",
  "otp_records",
  "refresh_tokens",
  "charging_stations",
  "notifications",
  "app_notifications",
  "admin_alerts",
  "feedback",
  "agreements",
  "breakdowns",
  "service_centres",
  "service_slots",
  "service_requests",
  "service_appointments",
  "audit_logs",
  "payment_gateways",
  "gps_integrations",
  "gps_track_points",
  "tracking_partner_tenants",
  "tracking_partner_assets",
];

async function findTenant(db, value) {
  return db.collection("tenants").findOne({ $or: [{ slug: value }, { slugAliases: value }] });
}

async function countRows(db, tenantId) {
  let total = 0;
  for (const name of TENANT_COLLECTIONS) {
    try {
      total += await db.collection(name).countDocuments({ tenantId });
    } catch {
      /* ignore */
    }
  }
  return total;
}

async function reassign(db, fromId, toId) {
  if (fromId === toId) return;
  for (const name of TENANT_COLLECTIONS) {
    try {
      const result = await db.collection(name).updateMany({ tenantId: fromId }, { $set: { tenantId: toId } });
      if (result.modifiedCount) console.log(`  ${name}: moved ${result.modifiedCount}`);
    } catch {
      /* ignore */
    }
  }
}

async function main() {
  const client = new MongoClient(uri, { family: 4, serverSelectionTimeoutMS: 15000 });
  await client.connect();
  const db = client.db(dbName);
  console.log("Connected", uri.replace(/\/\/.*@/, "//"));

  const tenants = await db.collection("tenants").find({}, { projection: { slug: 1, name: 1, status: 1 } }).toArray();
  console.log("Tenants:", tenants.map((t) => `${t.slug} (${t.status})`).join(", ") || "(none)");

  let oldDoc = null;
  for (const slug of LEGACY) {
    oldDoc = await findTenant(db, slug);
    if (oldDoc) break;
  }
  const newDoc = await findTenant(db, TARGET);

  if (!oldDoc && !newDoc) {
    console.log(`No ${TARGET} or ${LEGACY[0]} tenant found. Create the company in admin, then re-run.`);
    await client.close();
    return;
  }

  if (newDoc && !oldDoc) {
    await db.collection("tenants").updateOne({ _id: newDoc._id }, { $addToSet: { slugAliases: { $each: LEGACY } } });
    console.log(`Tenant already uses ${TARGET}. Legacy slugs kept as aliases. id=${newDoc._id}`);
    await client.close();
    return;
  }

  if (oldDoc && !newDoc) {
    await db.collection("tenants").updateOne(
      { _id: oldDoc._id },
      { $set: { slug: TARGET }, $addToSet: { slugAliases: { $each: [oldDoc.slug, ...LEGACY] } } },
    );
    console.log(`Renamed ${oldDoc.slug} → ${TARGET}. Same company id ${oldDoc._id}; riders/vehicles/bookings unchanged.`);
    await client.close();
    return;
  }

  if (String(oldDoc._id) === String(newDoc._id)) {
    await db.collection("tenants").updateOne(
      { _id: newDoc._id },
      { $set: { slug: TARGET }, $addToSet: { slugAliases: { $each: [oldDoc.slug, ...LEGACY] } } },
    );
    console.log(`Normalized slug to ${TARGET} on ${newDoc._id}`);
    await client.close();
    return;
  }

  const oldCount = await countRows(db, String(oldDoc._id));
  const newCount = await countRows(db, String(newDoc._id));
  const keepOld = newCount === 0 || oldCount >= newCount;
  const keep = keepOld ? oldDoc : newDoc;
  const drop = keepOld ? newDoc : oldDoc;
  console.log(`Merging ${drop.slug} (${await countRows(db, String(drop._id))} docs) into ${keep.slug} (${await countRows(db, String(keep._id))} docs)`);
  await reassign(db, String(drop._id), String(keep._id));
  await db.collection("tenants").updateOne(
    { _id: drop._id },
    {
      $set: {
        slug: `archived-${drop.slug}-${String(drop._id).slice(-6)}`,
        status: "Archived",
      },
    },
  );
  await db.collection("tenants").updateOne(
    { _id: keep._id },
    {
      $set: { slug: TARGET, status: "Active" },
      $addToSet: { slugAliases: { $each: [oldDoc.slug, newDoc.slug, ...LEGACY] } },
    },
  );
  console.log(`Done. Live slug is ${TARGET}, company id ${keep._id}`);
  await client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
