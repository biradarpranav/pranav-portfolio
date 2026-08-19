export type SocialKind =
  | "email"
  | "linkedin"
  | "github"
  | "portfolio"
  | "resume";

export interface SocialLink {
  readonly kind: SocialKind;
  readonly label: string;
  readonly href: string | null;
  readonly available: boolean;
}

export const socials = [
  {
    kind: "email",
    label: "Email",
    href: "mailto:pranavbiradar09@gmail.com",
    available: true,
  },
  {
    kind: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/erpranavbiradar",
    available: true,
  },
  {
    kind: "github",
    label: "GitHub",
    href: "https://github.com/biradarpranav",
    available: true,
  },
  {
    kind: "portfolio",
    label: "Portfolio",
    href: null,
    available: false,
  },
  {
    kind: "resume",
    label: "Resume",
    href: "/resume/PranavBiradar_Resume.pdf",
    available: true,
  },
] satisfies readonly SocialLink[];