import Link from "next/link";
import { content } from "@/lib/data";
import { ProductCard } from "@/components/sites/egakids/Cards";

const home = content["/"];
export default function Home() {
  return <main>
    {home.sections?.map((section, index) => <section key={`${section.title}-${index}`} className="mx-auto max-w-[1440px] px-4 py-8 sm:py-12">
      {section.title && <h2 className="mb-5 text-center text-2xl font-bold text-[#2b2d52] sm:text-3xl">{section.title}</h2>}
      {section.images.length > 0 && <div className={`grid gap-4 ${section.images.length > 1 ? "grid-cols-2 md:grid-cols-3" : "grid-cols-1"}`}>
        {section.images.map((img, i) => <img key={`${img.src}-${i}`} src={img.src} alt={img.alt} loading={index === 0 ? "eager" : "lazy"} className="h-full max-h-[580px] w-full rounded-xl object-cover" />)}
      </div>}
      {section.links.length > 0 && <div className="mt-5 flex flex-wrap justify-center gap-3">{section.links.slice(0, 8).map((link, i) => <Link key={`${link.href}-${i}`} href={link.href} className="rounded-full bg-[#fff0f4] px-4 py-2 font-semibold text-[#2b2d52]">{link.label}</Link>)}</div>}
      {section.products.length > 0 && <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{section.products.slice(0, 8).map((p) => <ProductCard key={p.href} item={p} />)}</div>}
      {section.copy && <p className="mx-auto max-w-3xl text-center">{section.copy}</p>}
    </section>)}
  </main>;
}
