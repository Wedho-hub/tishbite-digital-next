import crypto from "crypto";
import connectDB from "@/lib/db";
import Payment from "@/models/Payment";
import { generateSignature, PAYFAST_URL } from "@/lib/payfast";
import { getProductBySlug } from "@/lib/products";
import { isValidSAPhone } from "@/lib/validate";

const MERCHANT_ID = process.env.PAYFAST_MERCHANT_ID;
const MERCHANT_KEY = process.env.PAYFAST_MERCHANT_KEY;
const PASSPHRASE = process.env.PAYFAST_PASSPHRASE || null;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tishbitedigital.co.za";

export async function POST(request) {
  try {
    await connectDB();
    const { firstName, lastName, email, phone, serviceSlug, paymentType } = await request.json();

    if (!firstName || !lastName || !email || !serviceSlug) {
      return Response.json({ message: "Missing required fields." }, { status: 400 });
    }
    if (!phone || !isValidSAPhone(phone)) {
      return Response.json({ message: "A valid South African phone or WhatsApp number is required." }, { status: 400 });
    }

    // The amount is never taken from the client — it's looked up here from
    // the catalog by slug, so a tampered request body can't change what's
    // actually charged. See scripts/verify-checkout-pricing.mjs.
    const product = getProductBySlug(serviceSlug);
    if (!product) {
      return Response.json({ message: "Service not found." }, { status: 404 });
    }

    const wantsInstallment = paymentType === "installment";
    if (wantsInstallment && !product.installment) {
      return Response.json({ message: "This service doesn't offer an instalment plan." }, { status: 400 });
    }

    const parsedAmount = wantsInstallment ? product.installment.amount : product.numericPrice;
    if (!parsedAmount || parsedAmount <= 0) {
      return Response.json({ message: "This service isn't available for direct checkout — please contact us for a quote." }, { status: 400 });
    }

    const internalRef = crypto.randomBytes(12).toString("hex");

    await Payment.create({
      internalRef,
      firstName,
      lastName,
      email,
      phone,
      service: product.title,
      amount: parsedAmount,
      paymentType: wantsInstallment ? "installment" : "once-off",
      status: "pending",
    });

    const pfData = {
      merchant_id: MERCHANT_ID,
      merchant_key: MERCHANT_KEY,
      return_url: `${SITE_URL}/payment/success?ref=${internalRef}`,
      cancel_url: `${SITE_URL}/payment/cancel?ref=${internalRef}&service=${encodeURIComponent(product.slug)}`,
      notify_url: `${SITE_URL}/api/payments/notify`,
      name_first: firstName,
      name_last: lastName,
      email_address: email,
      cell_number: phone,
      m_payment_id: internalRef,
      amount: parsedAmount.toFixed(2),
      item_name: product.title,
      item_description: `${wantsInstallment ? "Instalment payment" : "Once-off payment"} for ${product.title}`,
    };

    pfData.signature = generateSignature(pfData, PASSPHRASE);

    return Response.json({ pfUrl: PAYFAST_URL, params: pfData });
  } catch (err) {
    console.error("[payments/initiate] error", err);
    return Response.json({ message: "Failed to initiate payment." }, { status: 500 });
  }
}
