export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "googleScholar" | "huggingFace" | "orcid";
}

export const site = {
  name: "Ryota Murai",
  alternateNames: ["村井亮太", "rmuraix"],
  orcid: "0009-0007-0248-9267",
  role: "Master's Student in Computer Vision",
  bio: "I work on making visual information legible to machines — sign language recognition, temporal localization, and multimodal fusion — and on turning those results into systems people can actually use.",
  url: "https://rmurai.com",
  description:
    "Ryota Murai — master's student in computer vision. Research on Japanese sign language recognition, temporal localization, and multimodal fusion.",
  zenn: "https://zenn.dev/rmuraix",
} as const;

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/rmuraix", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rmurai/", icon: "linkedin" },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=dyLFMLoAAAAJ",
    icon: "googleScholar",
  },
  { label: "Hugging Face", href: "https://huggingface.co/rmuraix", icon: "huggingFace" },
  { label: "ORCID", href: `https://orcid.org/${site.orcid}`, icon: "orcid" },
];

export const sections = [
  { id: "index", label: "index" },
  { id: "publications", label: "publications" },
  { id: "awards", label: "awards" },
  { id: "blog", label: "blog" },
] as const;
