export type NavItem = { label: string; href: string; id: string };

/** Centre pill in the navbar. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About Me", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Portfolio", href: "#portfolio", id: "portfolio" },
];

/** Footer centre links. */
export const footerNav: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Portfolio", href: "#portfolio", id: "portfolio" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Contact", href: "#contact", id: "contact" },
];
