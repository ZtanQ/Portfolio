export type Social = {
  label: string;
  href: string;
  handle: string;
};

export const email = "g.alonsoreyna@gmail.com";

/**
 * Only links that actually resolve belong here. A dead link in the footer
 * costs more than a missing one.
 */
export const socials: readonly Social[] = [
  {
    label: "Email",
    href: `mailto:${email}`,
    handle: email,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/gabriel-reyna-alvarado",
    handle: "gabriel-reyna-alvarado",
  },
  {
    label: "GitHub",
    href: "https://github.com/ZtanQ",
    handle: "ZtanQ",
  },
] as const;
