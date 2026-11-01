import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import {
  validateInquiryForm,
  formatWhatsAppMessage,
  generateWhatsAppUrl,
  WHATSAPP_PHONE_NUMBER,
  WHATSAPP_BASE_URL,
} from "../utils/contactForm.ts";
import type { InquiryFormData } from "../utils/contactForm.ts";
import { PERSONAL_INFO } from "../data/portfolioData.ts";

console.log("=== TASK-064 Verification: Inquiry Form Validation & WhatsApp Serialization ===\n");

let passed = 0;
let failed = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passed++;
  } else {
    console.error(`[FAIL] ${message}`);
    failed++;
  }
}

// 1. Field Validation Tests
console.log("--- 1. Field Validation Tests ---");

const validFormData: InquiryFormData = {
  name: "Sarah Connor",
  email: "sarah@cyberdyne.io",
  projectType: "Product Design (SaaS / Web App)",
  budget: "$3,000 - $5,000 (Comprehensive MVP)",
  message: "We need a complete UX overhaul and design token architecture.",
};

const validResult = validateInquiryForm(validFormData);
assert(validResult.isValid === true, "Valid form data passes validation");
assert(Object.keys(validResult.errors).length === 0, "No errors on valid form data");

// Missing / empty name
const emptyNameResult = validateInquiryForm({ ...validFormData, name: "   " });
assert(emptyNameResult.isValid === false, "Whitespace name fails validation");
assert(Boolean(emptyNameResult.errors.name), "Error object contains name validation message");

// Invalid email
const invalidEmailResult = validateInquiryForm({ ...validFormData, email: "not-an-email" });
assert(invalidEmailResult.isValid === false, "Malformed email fails validation");
assert(Boolean(invalidEmailResult.errors.email), "Error object contains email validation message");

const emptyEmailResult = validateInquiryForm({ ...validFormData, email: "" });
assert(emptyEmailResult.isValid === false, "Empty email fails validation");
assert(Boolean(emptyEmailResult.errors.email), "Error object contains empty email message");

// Missing message
const emptyMsgResult = validateInquiryForm({ ...validFormData, message: "   " });
assert(emptyMsgResult.isValid === false, "Whitespace message fails validation");
assert(Boolean(emptyMsgResult.errors.message), "Error object contains message validation message");

// Missing project type
const emptyTypeResult = validateInquiryForm({ ...validFormData, projectType: "" });
assert(emptyTypeResult.isValid === false, "Empty projectType fails validation");

// Missing budget
const emptyBudgetResult = validateInquiryForm({ ...validFormData, budget: "" });
assert(emptyBudgetResult.isValid === false, "Empty budget fails validation");

// 2. Multi-line Strings & Symbol URI-Encoding Tests
console.log("\n--- 2. Multi-line Strings & Symbol Serialization ---");

const complexData: InquiryFormData = {
  name: "Alex & Partners / O'Reilly + Co.",
  email: "alex+dev@domain.co.id",
  projectType: "Design System & Component Tokens",
  budget: "$5,000+ (Enterprise System)",
  message: "Line 1: High-impact MVP & Scalability.\nLine 2: Target budget ~ $5,000+? Yes!\nLine 3: 100% test coverage & 60fps animations.",
};

const messageText = formatWhatsAppMessage(complexData);
assert(messageText.includes("Alex & Partners / O'Reilly + Co."), "Message includes exact company name with symbols");
assert(messageText.includes("alex+dev@domain.co.id"), "Message includes exact email");
assert(messageText.includes("Design System & Component Tokens"), "Message includes exact service type");
assert(messageText.includes("$5,000+ (Enterprise System)"), "Message includes exact budget string");
assert(messageText.includes("Line 1:") && messageText.includes("Line 2:") && messageText.includes("Line 3:"), "Message preserves multi-line string content");

const waUrl = generateWhatsAppUrl(complexData);
assert(waUrl.startsWith(WHATSAPP_BASE_URL), `URL begins with ${WHATSAPP_BASE_URL}`);
assert(waUrl.includes(`wa.me/${WHATSAPP_PHONE_NUMBER}`), `URL contains recipient phone ${WHATSAPP_PHONE_NUMBER}`);

// Check URI-encoding of symbols
assert(!waUrl.includes("Line 1:\n"), "Newlines are encoded rather than raw");
assert(waUrl.includes("%0A"), "Newlines are properly encoded as %0A in query string");
assert(!waUrl.includes(" "), "Spaces are URL-encoded rather than raw");
assert(decodeURIComponent(waUrl).includes(messageText), "Decoding the WhatsApp URL perfectly recovers original message text");

// 3. Component Code Integrity & Style Conformance Audit
console.log("\n--- 3. ContactSection Component Styling & Requirements Audit ---");

const componentPath = path.resolve(process.cwd(), "src/components/ContactSection.tsx");
const componentContent = fs.readFileSync(componentPath, "utf-8");

// 5 Controlled Input Fields
assert(componentContent.includes("id=\"contact-name\""), "Controlled field 1: name input present");
assert(componentContent.includes("id=\"contact-email\""), "Controlled field 2: email input present");
assert(componentContent.includes("id=\"contact-project-type\""), "Controlled field 3: projectType select present");
assert(componentContent.includes("id=\"contact-budget\""), "Controlled field 4: budget select present");
assert(componentContent.includes("id=\"contact-message\""), "Controlled field 5: message textarea present");

// Input Styling
assert(componentContent.includes("bg-[#1c1c1c]"), "Inputs styled with #1c1c1c fill");
assert(componentContent.includes("border-[#2d2d2d]"), "Inputs styled with 1px #2d2d2d borders");
assert(componentContent.includes("text-[#dedede]"), "Inputs styled with #dedede text");
assert(componentContent.includes("placeholder-[#8a8a8a]"), "Inputs styled with #8a8a8a placeholders");
assert(componentContent.includes("focus:ring-[#ffdd1a]"), "Inputs styled with #ffdd1a focus rings");

// Copy Email Button and 2.5s Timeout
assert(componentContent.includes("copyToClipboard"), "Copy Email utilizes copyToClipboard()");
assert(componentContent.includes("2500"), "Copied confirmation persists for 2.5 seconds (2500ms)");
assert(componentContent.includes("Copied to clipboard!"), "Displays 'Copied to clipboard!' confirmation badge");

// Direct Coordinates
assert(
  componentContent.includes(PERSONAL_INFO.contacts.email) || componentContent.includes("PERSONAL_INFO.contacts.email"),
  `Displays email coordinate ${PERSONAL_INFO.contacts.email}`
);
assert(
  componentContent.includes(PERSONAL_INFO.contacts.whatsapp) || componentContent.includes("PERSONAL_INFO.contacts.whatsapp"),
  `Displays WhatsApp coordinate ${PERSONAL_INFO.contacts.whatsapp}`
);
assert(componentContent.includes("linkedinUrl"), "Displays LinkedIn coordinate link");
assert(componentContent.includes("behanceUrl"), "Displays Behance coordinate link");
assert(componentContent.includes("Bogor") && componentContent.includes("GMT+7"), "Displays Bogor location and GMT+7 timezone stamp");

// Editorial Aesthetics: Removal of Cyberpunk Glitch & Neon
assert(!componentContent.includes("heading-glitch"), "Removed heading-glitch class");
assert(!componentContent.includes("text-gradient-split"), "Removed text-gradient-split class");
assert(!componentContent.includes("bg-solar-"), "Removed neon bg-solar classes");
assert(!componentContent.includes("bg-obsidian-"), "Removed obsidian background classes");
assert(!componentContent.includes("text-solar-"), "Removed text-solar classes");
assert(!componentContent.includes("border-solar-"), "Removed border-solar classes");

// Copyright Comment Preservation
assert(componentContent.includes("Copyright (c) Rendy Ariawindana"), "Preserved copyright comment in header");

// 4. Data Integrity Check: portfolioData.ts
console.log("\n--- 4. Data Integrity Verification ---");
const gitStatus = execSync("git status --porcelain src/data/portfolioData.ts").toString().trim();
assert(gitStatus === "", "src/data/portfolioData.ts remains untouched and pristine");

console.log(`\nTASK-064 Test Results: ${passed} passed, ${failed} failed.`);
if (failed > 0) {
  process.exit(1);
}
