import { object, optional, string } from "lesan";

/**
 * Localized text container — every language sub-field is optional so a record
 * may carry a partial set. The frontend renders `title[locale]` and falls back
 * to `selected_language`.
 */
export const localizedText = object({
  fa: optional(string()),
  en: optional(string()),
  ar: optional(string()),
});
