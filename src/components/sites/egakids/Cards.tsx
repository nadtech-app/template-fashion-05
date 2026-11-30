import Link from "next/link";
import type { Card } from "@/lib/data";

export function ProductCard({ item }: { item: Card }) {
  return <article className="min-w-0 overflow-hidden rounded-xl border border-[#eee] bg-white">
    <Link href={item.href} className="block"><img src={item.image} alt={item.title} loading="lazy" className="aspect-square w-full object-cover" /></Link>
    <div className="p-3"><Link href={item.href} className="line-clamp-2 min-h-10 font-semibold hover:text-[#f2487a]">{item.title}</Link>
      <p className="mt-2 font-bold text-[#d92f63]">{item.price}</p>{item.oldPrice && <del className="text-sm text-gray-500">{item.oldPrice}</del>}</div>
  </article>;
}

export function ArticleCard({ item }: { item: Card }) {
  return <Link href={item.href} className="overflow-hidden rounded-xl border border-[#eee] bg-white">
    {item.image && <img src={item.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />}
    <span className="block p-4 font-semibold hover:text-[#f2487a]">{item.title}</span>
  </Link>;
}

export function PageHero({ title, crumbs = [] }: { title: string; crumbs?: { label: string; href: string }[] }) {
  return <div className="bg-[#fff5f7] px-4 py-8 text-center"><nav className="mb-2 text-sm text-gray-500"><Link href="/">Trang chủ</Link>{crumbs.map((c) => <span key={`${c.label}${c.href}`}> / <Link href={c.href}>{c.label}</Link></span>)}</nav><h1 className="text-2xl font-bold text-[#2b2d52] sm:text-3xl">{title}</h1></div>;
}
