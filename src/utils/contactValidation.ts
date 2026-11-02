/**
 * Client-Side Validation Utilities for Contact Section
 * Conforms to RFC 5322 email specification and handles required contact brief fields.
 */

// RFC 5322 compliant email regex matching standard format name@domain.tld
export const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export interface ContactFormData {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Validates the contact form inputs requiring non-empty name, RFC-compliant email, and non-empty message.
 */
export function validateContactForm(data: { name: string; email: string; message: string }): {
  isValid: boolean;
  errors: FormErrors;
} {
  const errors: FormErrors = {};

  if (!data.name || !data.name.trim()) {
    errors.name = "Please enter your name or company.";
  }

  if (!data.email || !data.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Please enter a valid RFC-compliant email address.";
  }

  if (!data.message || !data.message.trim()) {
    errors.message = "Please describe your project brief or goals.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
