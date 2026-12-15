import type { Lang } from "@/i18n/lang";

/**
 * Fecha larga: "August 15, 2026" o "15 de agosto de 2026". En UTC, porque las
 * notas solo guardan el día y en Lima saldría el anterior.
 */
export function formatDate(input: string | Date, lang: Lang): string {
  const d = typeof input === "string" ? new Date(input) : input;
  return d.toLocaleDateString(lang === "es" ? "es-PE" : "en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Concatenación defensiva de className.
 * Uso: cn("base", condicion && "activo", otro)
 */
export function cn(
  ...inputs: Array<string | false | null | undefined>
): string {
  return inputs.filter(Boolean).join(" ");
}
