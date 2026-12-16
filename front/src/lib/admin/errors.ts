/**
 * Stable codes for backend messages the admin UI localizes.
 * Keep in sync with back/docs/plans/02-admin-and-hero-capabilities.md.
 */
export const BACKEND_ERROR_CODES: Record<string, string> = {
  "email or password is incorrect": "invalidCredentials",
  "account is suspended": "suspended",
  "account is deleted": "deleted",
  "an admin already exists": "adminExists",
  "email does not look valid": "invalidEmail",
  "password must be at least 8 characters": "passwordShort",
  "email already exists": "emailExists",
  "no active user": "unauthorized",
  "Invalid or expired token": "unauthorized",
  "post not found": "postNotFound",
  "post must be published": "postMustBePublished",
  "slug already exists": "slugExists",
  "key already exists": "keyExists",
  "category is in use": "categoryInUse",
  "tag is in use": "tagInUse",
  "selected language title is required": "selectedTitleRequired",
  "selected language body is required": "selectedBodyRequired",
  "cannot demote or remove the last active admin": "lastAdmin",
};

export function backendErrorCode(error: unknown): string {
  if (!(error instanceof Error)) return "generic";
  return BACKEND_ERROR_CODES[error.message] ?? "generic";
}
