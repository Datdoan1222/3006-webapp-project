import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";
import { LANGUAGE_COOKIE_NAME } from "./locale";
import { EnumLocale } from "@/types/locale";
import enMessages from "@/lib/i18n/messages/en.json";
import vnMessages from "@/lib/i18n/messages/vn.json";

const SUPPORTED_LOCALES = Object.values(EnumLocale);

const messagesMap: Record<string, typeof enMessages> = {
  [EnumLocale.English]: enMessages,
  [EnumLocale.VietNam]: vnMessages,
};

export default getRequestConfig(async () => {
  const store = await cookies();

  let cookieLocale = store.get(LANGUAGE_COOKIE_NAME)?.value ?? null;

  let locale: EnumLocale = SUPPORTED_LOCALES.includes(
    cookieLocale as EnumLocale,
  )
    ? (cookieLocale as EnumLocale)
    : EnumLocale.English;
  const messages = messagesMap[locale] || messagesMap[EnumLocale.English];

  return {
    locale,
    messages,
  };
});
