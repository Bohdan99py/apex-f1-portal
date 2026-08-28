export type TeamLinks = {
  store: string;
  site: string;
};

export const TEAM_LINKS: Record<string, TeamLinks> = {
  ferrari: {
    store: "https://store.ferrari.com/",
    site: "https://www.ferrari.com/en-EN/formula1",
  },
  mercedes: {
    store: "https://shop.mercedesamgf1.com/",
    site: "https://www.mercedesamgf1.com/",
  },
  mclaren: {
    store: "https://store.mclaren.com/",
    site: "https://www.mclaren.com/racing/",
  },
  redbull: {
    store: "https://www.redbullshop.com/en-int/",
    site: "https://www.redbullracing.com/",
  },
  racingbulls: {
    store: "https://www.visacashapprb.com/int-en/shop",
    site: "https://www.visacashapprb.com/",
  },
  alpine: {
    store: "https://alpine-collection.com/",
    site: "https://www.alpinecars.com/",
  },
  williams: {
    store: "https://shop.williamsf1.com/",
    site: "https://www.williamsf1.com/",
  },
  astonmartin: {
    store: "https://shop.astonmartinf1.com/",
    site: "https://www.astonmartinf1.com/",
  },
  haas: {
    store: "https://www.haasf1.shop/",
    site: "https://www.haasf1team.com/",
  },
  audi: {
    store: "https://store.audif1.com/",
    site: "https://www.audif1.com/en",
  },
  cadillac: {
    store: "https://shop.cadillacf1team.com/",
    site: "https://www.cadillacf1team.com/",
  },
};

export function teamLinks(teamId: string): TeamLinks | undefined {
  return TEAM_LINKS[teamId];
}
