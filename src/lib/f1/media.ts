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
  cadillac: {
    url: "/f1/teams/cadillac.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Cadillac_-_MAC-26.jpg",
  },
};

export const DRIVER_PHOTOS: Record<string, MediaAsset> = {
  antonelli: {
    url: "/f1/drivers/antonelli.jpg",
    author: "Kuyper",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Kimi_Antonelli_at_the_2025_US_Grand_Prix_in_Austin,_TX_(cropped).jpg",
  },
  russell: {
    url: "/f1/drivers/russell.jpg",
    author: "Raph_PH",
    license: "CC BY 2.0",
    page: "https://commons.wikimedia.org/wiki/File:KingsLeonSilverstne040724_(28_of_112)_(53838006028)_(cropped).jpg",
  },
  hamilton: {
    url: "/f1/drivers/hamilton.jpg",
    author: "Number 10",
    license: "OGL 3",
    page: "https://commons.wikimedia.org/wiki/File:Prime_Minister_Keir_Starmer_meets_Sir_Lewis_Hamilton_(54566928382)_(cropped).jpg",
  },
  norris: {
    url: "/f1/drivers/norris.jpg",
    author: "Original:  Steffen Prößdorf; Derivative work:  Mb2437",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2024-08-25_Motorsport,_Formel_1,_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3968_by_Stepro_(cropped2).jpg",
  },
  leclerc: {
    url: "/f1/drivers/leclerc.jpg",
    author: "Gabriel Hutchinson",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Charles_Leclerc_at_the_2026_Cannes_Film_Festival_(cropped).jpg",
  },
  verstappen: {
    url: "/f1/drivers/verstappen.jpg",
    author: "Steffen Prößdorf",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2024-08-25_Motorsport,_Formel_1,_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3973_by_Stepro_(medium_crop).jpg",
  },
  piastri: {
    url: "/f1/drivers/piastri.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Oscar_Piastri_(cropped)_(cropped).jpg",
  },
  hadjar: {
    url: "/f1/drivers/hadjar.jpg",
    author: "Yu Chu Chin",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Isack_Hadjar_at_the_Melbourne_Walk_during_the_2026_Australian_Grand_Prix_(028A8753)_(cropped).jpg",
  },
  lawson: {
    url: "/f1/drivers/lawson.jpg",
    author: "Yu Chu Chin",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Liam_Lawson_at_the_Red_Bull_Fan_Zone_%E2%80%93_Crown_Riverwalk,_Melbourne_(028A7795).jpg",
  },
  gasly: {
    url: "/f1/drivers/gasly.jpg",
    author: "nabtifal",
    license: "CC BY 2.0",
    page: "https://commons.wikimedia.org/wiki/File:2022_French_Grand_Prix_(52279066548)_(cropped)_(cropped).png",
  },
  alonso: {
    url: "/f1/drivers/alonso.jpg",
    author: "United Autosports",
    license: "CC BY-SA 2.0",
    page: "https://commons.wikimedia.org/wiki/File:Alonso-68_(24710447098).jpg",
  },
  sainz: {
    url: "/f1/drivers/sainz.jpg",
    author: "Dorian Schuster (XaviYuahanda)",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Formula1Gabelhofen2022_(04)_(cropped2).jpg",
  },
  albon: {
    url: "/f1/drivers/albon.jpg",
    author: "Yu Chu Chin",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Alex_Albon_at_the_Melbourne_Walk_during_the_2026_Australian_Grand_Prix_(028A8626)_(cropped).jpg",
  },
  hulkenberg: {
    url: "/f1/drivers/hulkenberg.jpg",
    author: "Marc Alvarado",
    license: "CC BY-SA 2.0",
    page: "https://commons.wikimedia.org/wiki/File:2019_Formula_One_tests_Barcelona,_Hulkenberg_(40287128313).jpg",
  },
  bearman: {
    url: "/f1/drivers/bearman.jpg",
    author: "Liauzh",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2025_Japan_GP_-_Haas_-_Oliver_Bearman_-_Thursday_(cropped).jpg",
  },
  ocon: {
    url: "/f1/drivers/ocon.jpg",
    author: "Rrtb505050",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Esteban_Ocon_2024_Suzuka_(cropped).jpg",
  },
  lindblad: {
    url: "/f1/drivers/lindblad.jpg",
    author: "Yu Chu Chin",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Arvid_Lindblad_at_the_Red_Bull_Fan_Zone_%E2%80%93_Crown_Riverwalk,_Melbourne_(028A7869)_(cropped).jpg",
  },
  colapinto: {
    url: "/f1/drivers/colapinto.jpg",
    author: "Yu Chu Chin",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Franco_Colapinto_at_the_Melbourne_Walk_during_the_2026_Australian_Grand_Prix_(028A8698)_cropped.jpg",
  },
  bortoleto: {
    url: "/f1/drivers/bortoleto.jpg",
    author: "Yu Chu Chin",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Gabriel_Bortoleto_at_the_Melbourne_Walk_during_the_2026_Australian_Grand_Prix_(028A8581)_cropped.jpg",
  },
  bottas: {
    url: "/f1/drivers/bottas.jpg",
    author: "Yu Chu Chin",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Valtteri_Bottas_at_the_2026_Adelaide_Motorsport_Festival_(028A7556).jpg",
  },
  stroll: {
    url: "/f1/drivers/stroll.jpg",
    author: "Liauzh",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2025_Japan_GP_-_Aston_Martin_-_Lance_Stroll_-_Fanzone_Stage_(cropped).jpg",
  },
  tsunoda: {
    url: "/f1/drivers/tsunoda.jpg",
    author: "Yu Chu Chin",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Yuki_Tsunoda_at_the_Melbourne_Walk_during_the_2026_Australian_Grand_Prix_(028A8096).jpg",
  },
  perez: {
    url: "/f1/drivers/perez.jpg",
    author: "XaviYuahanda",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Sergio_P%C3%A9rez_2019_(cropped).jpg",
  },
};

export function teamPhoto(id: string): MediaAsset | undefined {
  return TEAM_PHOTOS[id];
}

export function driverPhoto(id: string): MediaAsset | undefined {
  return DRIVER_PHOTOS[id];
}
