type SocialLink = {
  name: string;
  url: string;
};

type Site = {
  url: string;
  email: string;
  social: readonly SocialLink[];
};

export const site = {
  url: "[À COMPLÉTER]",
  email: "mahenintsoafyitokiana@gmail.com",
  social: [
    { name: "GitHub", url: "[À COMPLÉTER]" },
    { name: "LinkedIn", url: "[À COMPLÉTER]" },
    { name: "Malt", url: "[À COMPLÉTER]" },
  ],
} as const satisfies Site;
