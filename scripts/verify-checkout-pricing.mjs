// Proves that a tampered price can't change what's actually charged.
// Hits the real /api/payments/initiate route (must be running — see the
// BASE_URL note below) with a legitimate request and a tampered one, and
// asserts PayFast is told to charge the catalog price in both cases.
//
// Usage: node scripts/verify-checkout-pricing.mjs
// Requires the app running locally, e.g. `npm run dev` on :3000, or pass
// BASE_URL=http://localhost:3001 for a `next start` build.

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

const REAL_PRICE = 1499; // Google Business Profile Setup & Optimisation, from lib/products.js
const SERVICE_SLUG = "google-business-profile-setup";

const baseBody = {
  firstName: "Test",
  lastName: "Buyer",
  email: "test-buyer@example.com",
  phone: "+27640584229",
  serviceSlug: SERVICE_SLUG,
  paymentType: "once-off",
};

async function initiate(body) {
  const res = await fetch(`${BASE_URL}/api/payments/initiate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    process.exitCode = 1;
  } else {
    console.log(`PASS: ${message}`);
  }
}

async function main() {
  console.log(`Running against ${BASE_URL}\n`);

  // 1. Legitimate request charges the real catalog price.
  const legit = await initiate(baseBody);
  assert(legit.status === 200, "legitimate request succeeds (200)");
  assert(
    legit.data?.params?.amount === REAL_PRICE.toFixed(2),
    `legitimate request charges the real price (R${REAL_PRICE}), got R${legit.data?.params?.amount}`
  );

  // 2. A client sending a tampered "amount" field (an old attack this route
  // used to trust) is ignored — the server never reads it from the body.
  const tampered = await initiate({ ...baseBody, amount: 5 });
  assert(tampered.status === 200, "tampered request still succeeds (200)");
  assert(
    tampered.data?.params?.amount === REAL_PRICE.toFixed(2),
    `tampered amount=5 is ignored, real price (R${REAL_PRICE}) is still charged, got R${tampered.data?.params?.amount}`
  );

  // 3. An unknown service id is rejected outright, not silently priced at 0.
  const unknown = await initiate({ ...baseBody, serviceSlug: "not-a-real-service" });
  assert(unknown.status === 404, `unknown service id is rejected (404), got ${unknown.status}`);

  if (process.exitCode) {
    console.error("\nOne or more checks FAILED.");
  } else {
    console.log("\nAll checks passed — price tampering is not possible.");
  }
}

main().catch((err) => {
  console.error("Script error:", err.message);
  process.exit(1);
});
