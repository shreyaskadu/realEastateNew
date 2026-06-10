export type Lang = "en" | "ar";

export type SliderItem = {
  title: string;
  description: string;
  button: string;
};

export type Translations = {
  home: {
    heroTitle: string;
    heroDesc: string;
    cta1: string;
    cta2: string;
    sectionTitle: string;
    sectionDesc: string;

    servicesTitle: string;
    services: string[];

    stats: {
      number: string;
      title: string;
    }[];

  };

  projects: {
    title: string;
    desc: string;
    items: string[];
  };

  offplan: {
    title: string;
    desc: string;
    points: string[];
  };

  approach: {
    title: string;
    steps: string[];
  };

  contact: {
    title: string;
    desc: string;
  };
  slider: SliderItem[];
};