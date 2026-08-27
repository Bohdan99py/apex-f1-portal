export type MediaAsset = {
  url: string;
  author: string;
  license: string;
  page: string;
};

export const PHOTO_SOURCE = "Wikimedia Commons";

export const TEAM_PHOTOS: Record<string, MediaAsset> = {
  ferrari: {
    url: "/f1/teams/ferrari.jpg",
    author: "Rjcastillo",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Ferrari_SF-26.jpg",
  },
  mercedes: {
    url: "/f1/teams/mercedes.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Mercedes_-_W17.jpg",
  },
  mclaren: {
    url: "/f1/teams/mclaren.jpg",
    author: "Martin Lee from London, UK",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Mclaren_MCL40_-_Lando_Norris_approaches_Spoon_Curve_at_Suzuka_during_the_2026_Japanese_GP_(55195326398).jpg",
  },
  redbull: {
    url: "/f1/teams/redbull.jpg",
    author: "Yu Chu Chin",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Red_Bull_Racing_RB22_of_Max_Verstappen_(028A8078).jpg",
  },
  alpine: {
    url: "/f1/teams/alpine.jpg",
    author: "Yu Chu Chin",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Alpine_A526_of_Pierre_Gasly_(028A8058).jpg",
  },
  haas: {
    url: "/f1/teams/haas.jpg",
    author: "Yu Chu Chin",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Haas_VF-26_of_Esteban_Ocon_(028A8050).jpg",
  },
  audi: {
    url: "/f1/teams/audi.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Audi_-_R26.jpg",
  },
  williams: {
    url: "/f1/teams/williams.jpg",
    author: "Yu Chu Chin",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Williams_FW48_of_Alexander_Albon_(028A8065).jpg",
  },
  astonmartin: {
    url: "/f1/teams/astonmartin.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Aston_Martin_-_AMR26.jpg",
  },
  racingbulls: {
    url: "/f1/teams/racingbulls.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Racing_Bulls_-_Arvid_Lindblad_-_Qualifying.jpg",
  },
};

export const DRIVER_PHOTOS: Record<string, MediaAsset> = {
  antonelli: {
    url: "/f1/drivers/antonelli.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Mercedes_-_Kimi_Antonelli_-_Qualifying.jpg",
  },
  russell: {
    url: "/f1/drivers/russell.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Mercedes_-_George_Russell_-_Qualifying.jpg",
  },
  hamilton: {
    url: "/f1/drivers/hamilton.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Ferrari_-_Lewis_Hamilton_-_Qualifying.jpg",
  },
  leclerc: {
    url: "/f1/drivers/leclerc.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Ferrari_-_Charles_Leclerc_-_Qualifying.jpg",
  },
  norris: {
    url: "/f1/drivers/norris.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_McLaren_-_Lando_Norris_-_Qualifying.jpg",
  },
  verstappen: {
    url: "/f1/drivers/verstappen.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Red_Bull_-_Max_Verstappen_-_Qualifying.jpg",
  },
  hadjar: {
    url: "/f1/drivers/hadjar.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Red_Bull_-_Isack_Hadjar_-_Sprint_Qualifying.jpg",
  },
  piastri: {
    url: "/f1/drivers/piastri.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_McLaren_-_Oscar_Piastri_-_Qualifying.jpg",
  },
  lawson: {
    url: "/f1/drivers/lawson.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Racing_Bulls_-_Liam_Lawson_-_Qualifying.jpg",
  },
  gasly: {
    url: "/f1/drivers/gasly.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Alpine_-_Pierre_Gasly_-_Qualifying.jpg",
  },
};

export function teamPhoto(id: string): MediaAsset | undefined {
  return TEAM_PHOTOS[id];
}

export function driverPhoto(id: string): MediaAsset | undefined {
  return DRIVER_PHOTOS[id];
}
