import raw from "@/data/content.json";

export type Card = { title: string; href: string; image: string; price?: string; oldPrice?: string };
export type Crumb = { label: string; href: string };
export type ContentPage = {
  type: string; title: string; products?: Card[]; related?: Card[]; posts?: Card[];
  images?: string[]; content?: string; price?: string; oldPrice?: string; summary?: string;
  sections?: { title: string; images: { src: string; alt: string }[]; links: Crumb[]; products: Card[]; copy: string }[];
  blocks?: { kind: string; text: string }[]; details?: string[]; image?: string; crumbs?: Crumb[];
};
export const content = raw as unknown as Record<string, ContentPage>;
export const site = raw["_site"] as unknown as { name: string; logo: string; promo: string; menu: Crumb[]; phone: string; email: string; address: string };
export const routes = Object.keys(content).filter((key) => key !== "_site");
