import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Payment, PaymentDocument } from '../schemas/booking.schema';
import { readSecret } from '../config/secrets';

type PayuLink = { id: string; url: string };

@Injectable()
export class PayuService {
  private readonly logger = new Logger(PayuService.name);
  private token: { value: string; expiresAt: number } | null = null;

  constructor(
    private config: ConfigService,
    @InjectModel(Payment.name) private paymentModel: Model<PaymentDocument>,
  ) {}

  enabled() {
    return Boolean(this.clientId() && this.clientSecret());
  }

  private clientId() {
    return readSecret(this.config, 'PAYU_CLIENT_ID', '');
  }

  private clientSecret() {
    return readSecret(this.config, 'PAYU_CLIENT_SECRET', '');
  }

  private authUrl() {
    return readSecret(this.config, 'PAYU_AUTH_URL', 'https://accounts.payu.in/oauth/token');
  }

  private apiUrl() {
    return readSecret(this.config, 'PAYU_API_URL', 'https://oneapi.payu.in').replace(/\/$/, '');
  }

  private merchantId() {
    return readSecret(this.config, 'PAYU_MERCHANT_ID', '');
  }

  async createCheckout(input: {
    amount: number;
    description: string;
    invoiceNumber: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    successUrl: string;
    failureUrl: string;
  }): Promise<PayuLink> {
    if (!this.enabled()) {
      throw new BadRequestException('PayU is not configured. Set PAYU_CLIENT_ID and PAYU_CLIENT_SECRET.');
    }
    if (!(input.amount > 0)) {
      throw new BadRequestException('PayU requires a payable amount. Contact helloeveez for custom fleet pricing.');
    }
    const token = await this.accessToken();
    const body = {
      subAmount: Number(input.amount.toFixed(2)),
      isAmountFilledByCustomer: false,
      description: input.description.slice(0, 120),
      source: 'API',
      invoiceNumber: input.invoiceNumber.slice(0, 50),
      successURL: input.successUrl,
      failureURL: input.failureUrl,
      customer: {
        name: input.customerName,
        email: input.customerEmail,
        phone: input.customerPhone,
      },
    };
    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
    const merchantId = this.merchantId();
    if (merchantId) headers.merchantId = merchantId;

    const attempts = [`${this.apiUrl()}/payment-links`, `${this.apiUrl()}/paymentLinks`];
    let lastError = 'PayU did not return a checkout URL';
    for (const url of attempts) {
      const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
      const json = (await res.json().catch(() => ({}))) as Record<string, any>;
      const link = this.extractLink(json);
      if (res.ok && link) return link;
      lastError = json.message || json.error || json.error_description || JSON.stringify(json).slice(0, 300) || `PayU ${res.status}`;
      this.logger.warn(`PayU ${url} failed: ${lastError}`);
    }
    throw new BadRequestException(lastError);
  }

  async markFromReturn(query: Record<string, string | string[] | undefined>) {
    const status = String(first(query.status) || first(query.txnStatus) || '').toLowerCase();
    const txnid = first(query.txnid) || first(query.invoiceNumber) || first(query.ref) || first(query.udf1);
    const mihpayid = first(query.mihpayid) || first(query.payuMoneyId) || first(query.id);
    if (!txnid && !mihpayid) return { paid: false };
    const paid = ['success', 'captured', 'completed', 'paid'].includes(status) || status === '';
    const or: object[] = [];
    if (txnid) or.push({ gatewayOrderId: txnid }, { reference: txnid }, { bookingId: txnid });
    if (mihpayid) or.push({ gatewayPaymentId: mihpayid });
    const ref = first(query.ref);
    if (ref) or.push({ bookingId: ref });
    if (!or.length) return { paid: false };
    const payment = await this.paymentModel.findOne({ $or: or }).catch(() => null);
    if (!payment) return { paid: false, txnid };
    if (paid && payment.status !== 'Paid') {
      payment.status = 'Paid';
      payment.gatewayProvider = 'PayU';
      payment.method = 'PayU';
      if (mihpayid) payment.gatewayPaymentId = mihpayid;
      payment.paidAt = new Date();
      await payment.save();
    } else if (!paid && payment.status === 'Created') {
      payment.status = 'Failed';
      payment.gatewayProvider = 'PayU';
      await payment.save();
    }
    return { paid: payment.status === 'Paid', paymentId: payment._id.toString(), bookingId: payment.bookingId };
  }

  private extractLink(json: Record<string, any>): PayuLink | null {
    const result = json.result || json.data || json;
    const url =
      result.paymentLink ||
      result.paymentLinkUrl ||
      result.invoiceUrl ||
      result.url ||
      result.shortUrl ||
      json.paymentLink;
    const id = String(result.id || result.invoiceNumber || result.paymentLinkId || json.id || '');
    if (!url || typeof url !== 'string') return null;
    return { id: id || url, url };
  }

  private async accessToken() {
    if (this.token && this.token.expiresAt > Date.now() + 30_000) return this.token.value;
    const body = new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: this.clientId(),
      client_secret: this.clientSecret(),
      scope: 'create_payment_links',
    });
    let res = await fetch(this.authUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    let json = (await res.json().catch(() => ({}))) as Record<string, any>;
    if (!res.ok || !json.access_token) {
      const fallback = new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: this.clientId(),
        client_secret: this.clientSecret(),
      });
      res = await fetch(this.authUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: fallback,
      });
      json = (await res.json().catch(() => ({}))) as Record<string, any>;
    }
    if (!json.access_token) {
      this.logger.error(`PayU token failed: ${JSON.stringify(json).slice(0, 400)}`);
      throw new BadRequestException(json.error_description || json.error || 'PayU authentication failed');
    }
    const ttl = Number(json.expires_in || 3000) * 1000;
    this.token = { value: json.access_token, expiresAt: Date.now() + ttl };
    return this.token.value;
  }
}

function first(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0];
  return value;
}
