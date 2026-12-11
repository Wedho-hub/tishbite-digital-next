import connectDB from "@/lib/db";
import Payment from "@/models/Payment";
import { isValidPayFastIP, verifyItnWithPayFast } from "@/lib/payfast";

// PayFast ITN (Instant Transaction Notification) — server-to-server POST.
export async function POST(request) {
  try {
    const formData = await request.formData();
    const itnData = Object.fromEntries(formData.entries());

    if (process.env.NODE_ENV === "production" && !isValidPayFastIP(request.headers)) {
      console.warn("[PayFast ITN] Invalid source IP");
      return new Response("Invalid IP", { status: 400 });
    }

    const isValid = await verifyItnWithPayFast(itnData);
    if (!isValid) {
      console.warn("[PayFast ITN] Failed PayFast server validation");
      return new Response("Invalid ITN", { status: 400 });
    }

    await connectDB();
    const payment = await Payment.findOne({ internalRef: itnData.m_payment_id });
    if (!payment) {
      console.warn("[PayFast ITN] No matching payment for", itnData.m_payment_id);
      return new Response("Unknown payment", { status: 400 });
    }

    // The amount PayFast says it collected must match what we told it to
    // charge at initiate time — catches a notify replayed/forged with a
    // different amount against a real, known m_payment_id.
    const paidAmount = parseFloat(itnData.amount_gross);
    if (Math.abs(paidAmount - payment.amount) > 0.01) {
      console.warn(
        `[PayFast ITN] Amount mismatch for ${itnData.m_payment_id}: expected ${payment.amount}, got ${paidAmount}`
      );
      return new Response("Amount mismatch", { status: 400 });
    }

    const statusMap = {
      COMPLETE: "complete",
      FAILED: "failed",
      PENDING: "pending",
      CANCELLED: "cancelled",
    };
    const newStatus = statusMap[itnData.payment_status] || "failed";

    payment.status = newStatus;
    payment.pfPaymentId = itnData.pf_payment_id;
    payment.itnRaw = itnData;
    await payment.save();

    return new Response("OK", { status: 200 });
  } catch (err) {
    console.error("[PayFast ITN] Error:", err);
    return new Response("Server error", { status: 500 });
  }
}
