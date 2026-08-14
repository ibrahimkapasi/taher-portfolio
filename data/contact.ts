export const contactDetails = {
  email: null,
  phone: "+91 9321531710",
  normalizedPhone: "919321531710",
  linkedinUrl: "https://www.linkedin.com/in/taher-patan-67359b175/",
  instagramUrl: "https://www.instagram.com/taherpatan5?igsh=bDBibDR4b3lmN2Y5",
} as const;

export const contactLinks = {
  whatsapp: `https://wa.me/${contactDetails.normalizedPhone}`,
  telephone: `tel:+${contactDetails.normalizedPhone}`,
  linkedin: contactDetails.linkedinUrl,
  instagram: contactDetails.instagramUrl,
} as const;

export type ContactAction = Readonly<{
  label: "LinkedIn" | "Instagram" | "Call" | "WhatsApp";
  href: string;
  accessibleLabel: string;
  external: boolean;
  detail: string;
}>;

export const primaryContactAction: ContactAction = {
  label: "WhatsApp",
  href: contactLinks.whatsapp,
  accessibleLabel: "Start a conversation with Taher on WhatsApp",
  external: true,
  detail: contactDetails.phone,
};

export const contactActions: ContactAction[] = [
  {
    label: "LinkedIn",
    href: contactLinks.linkedin,
    accessibleLabel: "Visit Taher's LinkedIn profile",
    external: true,
    detail: "Professional profile",
  },
  {
    label: "Instagram",
    href: contactLinks.instagram,
    accessibleLabel: "Visit Taher's Instagram profile",
    external: true,
    detail: "Social profile",
  },
  {
    label: "Call",
    href: contactLinks.telephone,
    accessibleLabel: `Call Taher at ${contactDetails.phone}`,
    external: false,
    detail: contactDetails.phone,
  },
  primaryContactAction,
];
