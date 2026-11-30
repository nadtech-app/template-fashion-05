import Link from "next/link";
import { site } from "@/lib/data";

export default function Footer() {
  return <footer className="mt-16 bg-[#2b2d52] px-5 py-10 text-white">
    <div className="mx-auto grid max-w-[1280px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
      <div><Link href="/"><img src={site.logo} alt={site.name} className="mb-4 w-[160px] brightness-0 invert" /></Link><p>Thời trang trẻ em EGA Kids – chất liệu an toàn, thiết kế dễ thương.</p></div>
      <div><h2 className="mb-3 font-bold">Danh mục</h2>{site.menu.slice(0, 7).map((x) => <Link key={x.href} className="mb-2 block text-sm hover:underline" href={x.href}>{x.label}</Link>)}</div>
      <div><h2 className="mb-3 font-bold">Hỗ trợ khách hàng</h2>{["/pages/chinh-sach-doi-tra","/pages/chinh-sach-van-chuyen","/pages/huong-dan-mua-hang","/pages/lien-he"].map((href) => <Link key={href} className="mb-2 block text-sm hover:underline" href={href}>{href.split("/").pop()?.replaceAll("-", " ")}</Link>)}</div>
      <div><h2 className="mb-3 font-bold">Liên hệ</h2><p className="text-sm">Địa chỉ: {site.address}</p><p className="mt-2 text-sm">Hotline: <a href={`tel:${site.phone}`}>{site.phone}</a></p><p className="mt-2 text-sm">Email: <a href={`mailto:${site.email}`}>{site.email}</a></p></div>
    </div>
    <p className="mx-auto mt-10 max-w-[1280px] border-t border-white/20 pt-5 text-center text-sm">© 2026 {site.name} · <a href="https://nadtech.app/" className="underline">Design &amp; development by NAD</a></p>
  </footer>;
}
