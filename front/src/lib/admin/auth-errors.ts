export const AUTH_ERROR_KEYS: Record<string, string> = {
  invalidCredentials: "errors.invalidCredentials",
  suspended: "errors.suspended",
  deleted: "errors.deleted",
  adminExists: "errors.adminExists",
  invalidEmail: "errors.invalidEmail",
  passwordShort: "errors.passwordShort",
  emailExists: "errors.emailExists",
  unauthorized: "errors.unauthorized",
  forbidden: "errors.forbidden",
  generic: "errors.generic",
};

export function authErrorKey(code: string): string {
  return AUTH_ERROR_KEYS[code] ?? AUTH_ERROR_KEYS.generic;
}
