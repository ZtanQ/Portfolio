import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLang, type Lang } from "./lang";

/** Language of the current route, for Server Components. */
export async function getLang(): Promise<Lang> {
  const value = await lang();
  if (!value || !isLang(value)) notFound();
  return value;
}
