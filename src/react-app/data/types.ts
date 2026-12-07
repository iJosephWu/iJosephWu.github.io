export type Lang = "en" | "zh";

export type CapabilityIcon = "spark" | "chart" | "database" | "blocks";
export type SkillIcon = "spark" | "terminal" | "workflow" | "cloud" | "layout" | "blocks" | "users";

export type NavLink = { id: string; label: string };

export type PortfolioContent = {
  meta: { title: string; description: string };
  profile: {
    role: string;
    label: string;
    headlineLead: string;
    headlineName: string;
    subhead: string;
    location: string;
    languages: string;
    portraitAlt: string;
    resume: string;
    resumeName: string;
  };
  ui: {
    downloadResume: string;
    viewWork: string;
    openMenu: string;
    closeMenu: string;
    backToTop: string;
    themeToLight: string;
    themeToDark: string;
    switchLanguage: string;
    brandHome: string;
    primaryNav: string;
    mobileNav: string;
    footerNav: string;
  };
  hero: { intro: string; facts: readonly string[] };
  about: {
    index: string;
    title: string;
    languagesTag: string;
    paragraphs: readonly string[];
    capabilities: readonly { title: string; icon: CapabilityIcon; body: string }[];
  };
  expertise: {
    index: string;
    title: string;
    lead: string;
    stackLabel: string;
    skillGroups: readonly {
      title: string;
      icon: SkillIcon;
      span: string;
      body: string;
      tags: readonly string[];
    }[];
  };
  experience: {
    index: string;
    title: string;
    lead: string;
    showContributions: string;
    hideContributions: string;
    jobs: readonly {
      company: string;
      role: string;
      dates: string;
      location: string;
      /** One-line company description; shown when the resume gives one. */
      companyNote?: string;
      summary: string;
      tags: readonly string[];
      contributions: readonly string[];
    }[];
  };
  projects: {
    index: string;
    title: string;
    lead: string;
    problemLabel: string;
    approachLabel: string;
    outcomeLabel: string;
    items: readonly {
      eyebrow: string;
      title: string;
      summary: string;
      flow: readonly string[];
      problem: string;
      approach: string;
      outcome: string;
      tags: readonly string[];
    }[];
  };
  philosophy: {
    index: string;
    title: string;
    lead: string;
    principles: readonly { number: string; title: string; body: string }[];
  };
  education: {
    index: string;
    school: string;
    degree: string;
    place: string;
    dates: string;
    achievementsLabel: string;
    achievements: readonly { title: string; body: string }[];
  };
  contact: {
    index: string;
    titleLines: readonly string[];
    intro: string;
    copy: string;
    copied: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    invalid: string;
    activate: (email: string) => string;
    failed: (email: string) => string;
    subject: (name: string) => string;
  };
  nav: readonly NavLink[];
  footer: {
    tagline: string;
    navigateLabel: string;
    columns: readonly (readonly NavLink[])[];
  };
};
