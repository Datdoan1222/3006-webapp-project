import { EnumLocale } from "@/types/locale";

export const LANGUAGE_COOKIE_NAME = "NEXT_LOCALE";
export const LABEL_LANGUAGE_BY_CODE: Record<EnumLocale, string> = {
  [EnumLocale.English]: "EN",
  [EnumLocale.VietNam]: "VN",
};
