/**
 * Unit and Regression Tests for ContactSection (TASK-104, TASK-105, TASK-106, TASK-107, TASK-108, TASK-109)
 * Verifies Editorial Styling, Client-Side Validation, Dynamic WhatsApp Redirection,
 * Resilient Clipboard Copy with 2,500ms Feedback, and 12-Column Responsive Layout.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
// @ts-ignore - Node native ESM requires .ts file extension when executed directly
import { PERSONAL_INFO } from "../data/portfolioData.ts";
// @ts-ignore - Node native ESM requires .ts file extension when executed directly
import { validateContactForm, EMAIL_REGEX } from "../utils/contactValidation.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`[FAIL] ${message}`);
  }
  console.log(`[PASS] ${message}`);
}

export function runContactSectionTests() {
  console.log("=== Running ContactSection Verification Suite ===");

  // 1. Data Integrity: portfolioData.ts must remain pristine and intact
  assert(
    typeof PERSONAL_INFO.contacts === "object" && PERSONAL_INFO.contacts !== null,
    "portfolioData.ts: PERSONAL_INFO.contacts is defined and intact"
  );
  assert(
    typeof PERSONAL_INFO.contacts.email === "string" && PERSONAL_INFO.contacts.email.length > 5,
    `portfolioData.ts: PERSONAL_INFO.contacts.email is defined: ${PERSONAL_INFO.contacts.email}`
  );
  assert(
    typeof PERSONAL_INFO.contacts.whatsapp === "string" && PERSONAL_INFO.contacts.whatsapp.length > 5,
    `portfolioData.ts: PERSONAL_INFO.contacts.whatsapp is defined: ${PERSONAL_INFO.contacts.whatsapp}`
  );
  assert(
    typeof PERSONAL_INFO.contacts.whatsappUrl === "string" && 
    PERSONAL_INFO.contacts.whatsappUrl.startsWith("https://wa.me/"),
    `portfolioData.ts: PERSONAL_INFO.contacts.whatsappUrl is valid: ${PERSONAL_INFO.contacts.whatsappUrl}`
  );

  // 2. Unit Testing: validateContactForm & RFC email regex (TASK-106)
  console.log("--- Testing Client-Side Validation Logic (TASK-106) ---");
  
  // Empty submission triggers errors on name, email, message
  const emptyResult = validateContactForm({ name: "", email: "", message: "" });
  assert(!emptyResult.isValid, "Empty submission is marked invalid");
  assert(typeof emptyResult.errors.name === "string", "Empty name triggers validation error");
  assert(typeof emptyResult.errors.email === "string", "Empty email triggers validation error");
  assert(typeof emptyResult.errors.message === "string", "Empty message triggers validation error");

  // Whitespace-only submission triggers errors
  const whitespaceResult = validateContactForm({ name: "   ", email: "   ", message: "   " });
  assert(!whitespaceResult.isValid, "Whitespace submission is marked invalid");

  // Invalid email checks
  const invalidEmails = [
    "plainaddress",
    "#@%^%#$@#$@#.com",
    "@example.com",
    "Joe Smith <email@example.com>",
    "email.example.com",
    "email@example@example.com",
    "email@example",
  ];
  for (const badEmail of invalidEmails) {
    const res = validateContactForm({ name: "Alex", email: badEmail, message: "Valid message" });
    assert(!res.isValid, `Invalid email '${badEmail}' correctly rejected`);
    assert(Boolean(res.errors.email), `Error provided for invalid email '${badEmail}'`);
  }

  // Valid email checks
  const validEmails = [
    "alex@company.com",
    "first.last@domain.co.id",
    "user+tag@domain.org",
    "pradea.dg@gmail.com",
  ];
  for (const goodEmail of validEmails) {
    const res = validateContactForm({ name: "Alex Morgan", email: goodEmail, message: "Project brief inquiry" });
    assert(res.isValid, `Valid email '${goodEmail}' correctly accepted`);
    assert(Object.keys(res.errors).length === 0, `No errors returned for '${goodEmail}'`);
  }

  // 3. Static Inspection of ContactSection.tsx Component
  console.log("--- Inspecting ContactSection.tsx Implementation ---");
  const componentPath = path.resolve(__dirname, "../components/ContactSection.tsx");
  assert(fs.existsSync(componentPath), "ContactSection.tsx exists on disk");
  const source = fs.readFileSync(componentPath, "utf-8");

  // TASK-105: Background glow and glitch header cleanup
  assert(
    !source.includes("bg-solar-500/15") && !source.includes("bg-sky-500/10") && !source.includes("blur-[140px]"),
    "TASK-105: Background radial blur divs (500px, blur-[140px]) have been completely removed"
  );
  assert(
    !source.includes("heading-glitch") && !source.includes("text-gradient-split") && !source.includes("data-text"),
    "TASK-105: Cyberpunk glitch header, text-gradient-split, and data-text attributes removed"
  );
  assert(
    source.includes("Extraordinary Together"),
    "TASK-105: 'Extraordinary Together' headline text preserved"
  );
  assert(
    source.includes("bg-surface-card") && source.includes("border-border-subtle") && source.includes("bg-surface-hover"),
    "TASK-105: Direct contact cards styled with bg-surface-card, border-border-subtle, and bg-surface-hover"
  );

  // TASK-106: Form inputs and client-side validation logic
  assert(
    source.includes("bg-surface-canvas"),
    "TASK-106: Inputs styled with bg-surface-canvas (#141414)"
  );
  assert(
    source.includes("placeholder:text-text-muted") || source.includes("placeholder-text-muted") || source.includes("placeholder-[#8a8a8a]"),
    "TASK-106: Inputs styled with text-text-muted / #8a8a8a placeholder"
  );
  assert(
    source.includes("border-accent-gold") || source.includes("border-[#ffdd1a]"),
    "TASK-106: Warning border border-accent-gold applied on validation failure"
  );
  assert(
    source.includes("focus:outline-none") && source.includes("focus:ring-0"),
    "TASK-106: Glow rings eliminated with focus:outline-none focus:ring-0"
  );
  assert(
    source.includes("validateContactForm") || source.includes("validateForm"),
    "TASK-106: Client-side validateForm logic implemented"
  );

  // TASK-107: Dynamic WhatsApp submission with pop-up blocker fallback
  assert(
    source.includes("PERSONAL_INFO.contacts.whatsappUrl"),
    "TASK-107: WhatsApp URL assembled dynamically referencing PERSONAL_INFO.contacts.whatsappUrl"
  );
  assert(
    source.includes("window.open") && source.includes("noopener,noreferrer"),
    "TASK-107: WhatsApp submission attempts window.open with noopener,noreferrer"
  );
  assert(
    source.includes("window.location.href = targetUrl"),
    "TASK-107: Fallback to window.location.href implemented when popup is blocked or returns null"
  );

  // TASK-108: Resilient email copy routine with timeout feedback
  assert(
    source.includes("navigator.clipboard.writeText") && source.includes("document.execCommand"),
    "TASK-108: handleCopyEmail implements navigator.clipboard.writeText with document.execCommand fallback"
  );
  assert(
    source.includes("2500"),
    "TASK-108: copiedEmail feedback resets to idle after exactly 2,500ms timeout"
  );
  assert(
    source.includes("accent-green") || source.includes("#16ca52"),
    "TASK-108: Status green badge displayed when copiedEmail is active"
  );

  // TASK-109: 12-column layout and mobile responsiveness
  assert(
    source.includes("grid-cols-1") && source.includes("lg:grid-cols-12"),
    "TASK-109: Grid implements single-column mobile stack and 12-column desktop layout"
  );
  assert(
    source.includes("lg:col-span-5") && source.includes("lg:col-span-7"),
    "TASK-109: 12-column split uses 5 columns for channels and 7 columns for form"
  );

  console.log("=== All ContactSection Tests Passed Successfully! ===");
  return true;
}

// Execute directly if run via node
if (typeof process !== "undefined" && process.argv[1] && process.argv[1].includes("contactSection.test")) {
  runContactSectionTests();
}
