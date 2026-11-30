import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allPages } from "@/lib/site";

export const dynamicParams = false;

const route = (slug?: string[]) => "/" + (slug ?? []).map(decodeURIComponent).join("/");

export function generateStaticParams() {
  return Object.keys(allPages).map((p) => ({ slug: p === "/" ? [] : p.slice(1).split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const page = allPages[route((await params).slug)];
  return page ? { title: page.title, description: page.description } : {};
}

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const page = allPages[route((await params).slug)];
  if (!page) notFound();
  return (
    <>
      {page.styles && <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: page.styles }} />}
      <main className={page.mainClass} dangerouslySetInnerHTML={{ __html: page.html }} />
    </>
  );
}
