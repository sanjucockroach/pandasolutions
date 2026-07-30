export const company = {
  name: "PANDA Solutions",
  siteUrl: "https://panda-solutions.openai.site",
  phoneDisplay: "+91 70268 11812",
  phoneE164: "+917026811812",
  whatsappNumber: "917026811812",
  email: null,
  address: null,
  socialLinks: [] as const,
  brochures: {
    schools: null,
    business: null,
  },
  copyrightYear: 2026,
} as const;

export const navigation = [
  { label: "Schools & EdTech", href: "/schools-edtech/" },
  { label: "Software & Business", href: "/software-business/" },
  { label: "NCERT Deck", href: "/ncert-deck/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
] as const;
