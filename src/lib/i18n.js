export const locales = ["en-US", "pt-BR"];
export const DEFAULT_LOCALE = "en-US";

export const hasLocale = (locale) => locales.includes(locale);

export const format = (template, values) =>
  template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

const dictionaries = {
  "pt-BR": {
    languageName: "Português",
    nav: {
      label: "Principal",
      about: "Sobre",
      projects: "Projetos",
      contact: "Contato",
      language: "Idioma",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
    },
    hero: { viewProjects: "Ver projetos", contact: "Entrar em contato", photoAlt: "Foto de {name}" },
    about: {
      title: "Sobre mim",
      summary: "Resumo",
      location: "Localização",
      projects: "Projetos",
      technologies: "Tecnologias",
    },
    projects: {
      title: "Projetos",
      sortBy: "Ordenar por",
      newest: "Mais recentes",
      oldest: "Mais antigos",
    },
    contact: { title: "Contato" },
    details: {
      back: "Voltar aos projetos",
      viewDetails: "Ver detalhes",
      about: "Sobre o projeto",
      aside: "Detalhes do projeto",
      technologies: "Tecnologias",
      repository: "Ver repositório",
      present: "atual",
    },
    carousel: {
      label: "Imagens do projeto {name}",
      slide: "{current} de {total}",
      imageAlt: "Imagem {current} do projeto {name}",
      previous: "Imagem anterior",
      next: "Próxima imagem",
    },
    meta: { title: "{name} - Portfolio", description: "{name}, {role}." },
  },
  "en-US": {
    languageName: "English",
    nav: {
      label: "Main",
      about: "About",
      projects: "Projects",
      contact: "Contact",
      language: "Language",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: { viewProjects: "View projects", contact: "Get in touch", photoAlt: "Photo of {name}" },
    about: {
      title: "About me",
      summary: "Summary",
      location: "Location",
      projects: "Projects",
      technologies: "Technologies",
    },
    projects: {
      title: "Projects",
      sortBy: "Sort by",
      newest: "Most recent",
      oldest: "Oldest",
    },
    contact: { title: "Contact" },
    details: {
      back: "Back to projects",
      viewDetails: "View details",
      about: "About the project",
      aside: "Project details",
      technologies: "Technologies",
      repository: "View repository",
      present: "present",
    },
    carousel: {
      label: "{name} project images",
      slide: "{current} of {total}",
      imageAlt: "Image {current} of the {name} project",
      previous: "Previous image",
      next: "Next image",
    },
    meta: { title: "{name} - Portfolio", description: "{name}, {role}." },
  },
};

export const getDictionary = (locale) => dictionaries[locale];
