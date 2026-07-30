import type { Metadata } from "next";

export const pageSeo = {
  home: {
    title: "PANDA Solutions | Software, School Technology and AI Services",
    description:
      "Digital products, learning experiences, connected systems and AI-enabled workflows for schools and businesses.",
    path: "/",
  },
  schools: {
    title: "Schools & EdTech",
    description:
      "NCERT Deck, classroom content, school systems, websites and AI-supported operations for schools and EdTech organisations.",
    path: "/schools-edtech/",
  },
  ncert: {
    title: "NCERT Deck for Classes 6-10",
    description:
      "Explore PANDA Solutions’ classroom-ready learning format for Classes 6-10 and request a demonstration on WhatsApp.",
    path: "/ncert-deck/",
  },
  business: {
    title: "Software & Business",
    description:
      "Web and mobile applications, AI workflows, CRM, customer assistants and digital growth systems shaped around real work.",
    path: "/software-business/",
  },
  about: {
    title: "About",
    description:
      "How PANDA Solutions approaches learning, software, connected workflows and practical AI with clarity and human oversight.",
    path: "/about/",
  },
  contact: {
    title: "Contact",
    description:
      "Choose your requirement and open a contextual WhatsApp conversation with PANDA Solutions.",
    path: "/contact/",
  },
  privacy: {
    title: "Privacy",
    description:
      "Plain-language information about local contact inputs, WhatsApp redirection and privacy on the PANDA Solutions website.",
    path: "/privacy/",
  },
} as const;

export function createMetadata(page: (typeof pageSeo)[keyof typeof pageSeo]): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      title: page.title,
      description: page.description,
      url: page.path,
      siteName: "PANDA Solutions",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "PANDA Solutions" }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: ["/og.png"],
    },
  };
}
