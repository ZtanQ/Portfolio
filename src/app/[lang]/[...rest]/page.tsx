import { notFound } from "next/navigation";

/** Any other address: shows not-found.tsx in the language of the visitor. */
export default function UnknownPage() {
  notFound();
}
