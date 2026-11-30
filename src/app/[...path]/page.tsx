import { notFound } from "next/navigation";
import { content, routes } from "@/lib/data";
import { ArticleCard, PageHero, ProductCard } from "@/components/sites/egakids/Cards";
import { AddToCart, CartView } from "@/components/sites/egakids/Cart";

type Props = { params: Promise<{ path: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return routes.filter((p) => p !== "/").map((p) => ({ path: p.slice(1).split("/") }));
}

function Grid({ items, articles = false }: { items: NonNullable<typeof content[string]["products"]>; articles?: boolean }) {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{items.map((item) => articles ? <ArticleCard key={item.href} item={item} /> : <ProductCard key={item.href} item={item} />)}</div>;
}

export default async function RoutePage({ params }: Props) {
  const { path } = await params;
  const url = `/${path.join("/")}`;
  const page = content[url];
  if (!page) notFound();
  if (page.type === "search") return <><PageHero title="Tìm kiếm" /><form action="/search" className="mx-auto my-12 flex max-w-2xl px-4"><input name="q" placeholder="Tìm theo tên sản phẩm..." className="min-w-0 flex-1 rounded-l-lg border border-gray-300 px-4 py-3" /><button className="rounded-r-lg bg-[#f2487a] px-5 font-semibold text-white">Tìm kiếm</button></form></>;
  if (page.type === "cart") return <><PageHero title="Giỏ hàng" /><section className="mx-auto max-w-5xl px-4 py-8"><CartView /></section></>;
  if (page.type === "collection") return <><PageHero title={page.title} crumbs={page.crumbs} /><section className="mx-auto max-w-[1280px] px-4 py-8"><Grid items={page.products ?? []} /></section></>;
  if (page.type === "product") return <><PageHero title={page.title} /><main className="mx-auto max-w-[1280px] px-4 py-8">
    <div className="grid gap-8 lg:grid-cols-2"><div className="grid grid-cols-2 gap-3">{page.images?.slice(0, 8).map((src, i) => <img key={`${src}-${i}`} src={src} alt={page.title} className="w-full rounded-xl object-cover" />)}</div>
      <div><h1 className="text-2xl font-bold text-[#2b2d52]">{page.title}</h1><p className="mt-4 text-2xl font-bold text-[#d92f63]">{page.price}</p>{page.oldPrice && <del className="text-gray-500">{page.oldPrice}</del>}<p className="mt-5">{page.summary}</p><AddToCart item={{ href: url, title: page.title, image: page.images?.[0] ?? "", price: page.price, oldPrice: page.oldPrice }} /></div></div>
    {page.content && <article className="detail-content mx-auto mt-12 max-w-4xl" dangerouslySetInnerHTML={{ __html: page.content }} />}
    {page.related?.length ? <section className="mt-14"><h2 className="mb-5 text-2xl font-bold">Sản phẩm liên quan</h2><Grid items={page.related} /></section> : null}
  </main></>;
  if (page.type === "article") return <><PageHero title={page.title} /><article className="detail-content mx-auto max-w-4xl px-4 py-10" dangerouslySetInnerHTML={{ __html: page.content ?? "" }} /></>;
  if (page.type === "blog-list") return <><PageHero title={page.title} /><section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-5 px-4 py-8 sm:grid-cols-2 lg:grid-cols-3"><Grid items={page.posts ?? []} articles /></section></>;
  if (page.type === "contact") return <><PageHero title={page.title} /><section className="mx-auto max-w-4xl px-4 py-10"><div className="space-y-3">{page.details?.map((line) => <p key={line}>{line}</p>)}</div><form className="mt-8 grid gap-3"><input required placeholder="Họ và tên" className="rounded border p-3" /><input type="email" required placeholder="Email" className="rounded border p-3" /><textarea required placeholder="Nội dung" rows={5} className="rounded border p-3" /><button className="w-fit rounded bg-[#f2487a] px-6 py-3 font-semibold text-white">Gửi liên hệ</button></form></section></>;
  if (page.type === "page") return <><PageHero title={page.title} /><article className="mx-auto max-w-4xl px-4 py-10">{page.blocks?.map((block, i) => {
    const Tag = (block.kind === "h1" || block.kind === "h2" || block.kind === "h3" ? block.kind : block.kind === "li" ? "p" : "p") as "p" | "h1" | "h2" | "h3";
    return <Tag key={`${i}-${block.text}`} className={block.kind.startsWith("h") ? "mb-4 mt-6 text-xl font-bold text-[#2b2d52]" : "mb-3 leading-7"}>{block.kind === "li" ? `• ${block.text}` : block.text}</Tag>;
  })}</article></>;
  return notFound();
}
