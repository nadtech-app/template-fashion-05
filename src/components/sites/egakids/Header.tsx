"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { site } from "@/lib/data";
import { CartCount } from "./Cart";

export default function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="bg-[#2b2d52] px-3 py-2 text-center text-sm font-semibold text-white">{site.promo}</div>
    <header className="sticky top-0 z-40 border-b border-[#eee] bg-white">
      <div className="mx-auto flex min-h-[78px] max-w-[1440px] items-center justify-between gap-4 px-4">
        <button className="lg:hidden" aria-label="Mở menu" onClick={() => setOpen(true)}><Menu /></button>
        <Link href="/" aria-label={site.name} className="shrink-0"><img src={site.logo} alt={site.name} className="h-auto w-[125px] sm:w-[160px]" /></Link>
        <nav className="hidden items-center gap-7 lg:flex">{site.menu.map((item) => <Link key={item.href} href={item.href} className="text-sm font-semibold hover:text-[#f2487a]">{item.label}</Link>)}</nav>
        <div className="flex items-center gap-4"><Link aria-label="Tìm kiếm" href="/search"><Search size={21} /></Link><Link aria-label="Giỏ hàng" href="/cart" className="relative"><ShoppingBag size={21} /><CartCount /></Link></div>
      </div>
    </header>
    {open && <div className="fixed inset-0 z-50 bg-black/40 lg:hidden" onClick={() => setOpen(false)}>
      <nav className="h-full w-[min(340px,85vw)] overflow-y-auto bg-white p-5" onClick={(e) => e.stopPropagation()}>
        <button className="mb-5 ml-auto block" aria-label="Đóng menu" onClick={() => setOpen(false)}><X /></button>
        {site.menu.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-[#eee] py-3 font-semibold">{item.label}</Link>)}
      </nav>
    </div>}
  </>;
}
