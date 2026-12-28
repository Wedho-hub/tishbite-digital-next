// Shared across every public form that collects an email address (contact,
// onboarding, subscribers). Deliberately stricter than "contains an @" —
// quotes, parens, semicolons and angle brackets are valid in RFC 5322's
// full grammar but are exactly what nodemailer's address parser has had
// real parsing/DoS bugs around, and this field often flows straight into
// `to`/`replyTo`. Rejecting those characters up front closes that off
// regardless of the nodemailer version in use.
const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export function isValidEmail(value) {
  return typeof value === "string" && value.length <= 254 && EMAIL_PATTERN.test(value);
}

// South African mobile numbers only, in either local (0XX XXX XXXX) or
// international (+27XX XXX XXXX) form — spaces/dashes/parens stripped
// before matching so any visually-formatted input is accepted.
const SA_PHONE_PATTERN = /^(0\d{9}|\+27\d{9})$/;

export function isValidSAPhone(value) {
  if (typeof value !== "string") return false;
  const digits = value.replace(/[\s()-]/g, "");
  return SA_PHONE_PATTERN.test(digits);
}

// Any other country: "+", country code, then the number (E.164, max 15
// digits). The "+" is required because without a country code we can't tell
// where the number is from or message it on WhatsApp. +27 is excluded so
// South African numbers still have to pass the stricter check above.
const INTERNATIONAL_PHONE_PATTERN = /^\+(?!27)[1-9]\d{6,14}$/;

export const PHONE_ERROR =
  "Enter a valid number, e.g. 064 058 4229. Outside South Africa, start with + and your country code, e.g. +44 7911 123456.";

export function isValidPhone(value) {
  if (typeof value !== "string") return false;
  if (isValidSAPhone(value)) return true;
  return INTERNATIONAL_PHONE_PATTERN.test(value.replace(/[\s().-]/g, ""));
}
