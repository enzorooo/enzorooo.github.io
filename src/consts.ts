import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Lorenzo Mercado",
  EMAIL: "hello@enzomerc.com",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_WORKS_ON_HOMEPAGE: 3,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Enzo Mercado, analytics engineer in Manila. Notes on life, work, and whatever else I'm into.",
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "A collection of articles on topics I am passionate about.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where I have worked and what I have done.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "A collection of my projects, with links to repositories and demos.",
};

export const SOCIALS: Socials = [
  { 
    NAME: "linkedin",
    HREF: "https://www.linkedin.com/in/enzomercadoph/",
  },
  { 
    NAME: "github",
    HREF: "https://github.com/enzorooo"
  }
];
