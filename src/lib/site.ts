import site from "@/data/site.json";
import pages from "@/data/pages.json";

export type Page = { title: string; description: string; mainClass: string; styles: string; html: string };
export const allPages = pages as Record<string, Page>;
export { site };
