"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { Card } from "@/lib/data";

type CartItem = Card & { quantity: number };
const KEY = "ega-kids-cart";
const read = (): CartItem[] => {
  try { return JSON.parse(localStorage.getItem(KEY) ?? "[]") as CartItem[]; } catch { return []; }
};
const save = (items: CartItem[]) => {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("ega-cart-change"));
};

export function AddToCart({ item }: { item: Card }) {
  return <button onClick={() => {
    const items = read();
    const found = items.find((x) => x.href === item.href);
    if (found) found.quantity += 1;
    else items.push({ ...item, quantity: 1 });
    save(items);
  }} className="mt-6 rounded-full bg-[#f2487a] px-8 py-3 font-bold text-white">Thêm vào giỏ hàng</button>;
}

export function CartCount() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const update = () => setCount(read().reduce((sum, item) => sum + item.quantity, 0));
    update(); window.addEventListener("storage", update); window.addEventListener("ega-cart-change", update);
    return () => { window.removeEventListener("storage", update); window.removeEventListener("ega-cart-change", update); };
  }, []);
  return <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-[#f2487a] text-xs text-white">{count}</span>;
}

export function CartView() {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    const update = () => setItems(read());
    update(); window.addEventListener("storage", update); window.addEventListener("ega-cart-change", update);
    return () => { window.removeEventListener("storage", update); window.removeEventListener("ega-cart-change", update); };
  }, []);
  if (!items.length) return <div className="py-16 text-center"><p>Giỏ hàng của bạn đang trống.</p><Link href="/collections/all" className="mt-5 inline-block rounded-full bg-[#f2487a] px-6 py-3 font-bold text-white">Tiếp tục mua sắm</Link></div>;
  return <div className="space-y-4">{items.map((item) => <div key={item.href} className="flex items-center gap-4 border-b py-4">
    <img src={item.image} alt={item.title} className="size-20 rounded object-cover" />
    <div className="min-w-0 flex-1"><Link href={item.href} className="font-semibold">{item.title}</Link><p className="text-[#d92f63]">{item.price}</p></div>
    <label className="flex items-center gap-2 text-sm">Số lượng <input aria-label={`Số lượng ${item.title}`} type="number" min="1" value={item.quantity} onChange={(e) => save(items.map((x) => x.href === item.href ? { ...x, quantity: Math.max(1, Number(e.target.value)) } : x))} className="w-16 rounded border p-2" /></label>
    <button onClick={() => save(items.filter((x) => x.href !== item.href))} className="text-sm text-[#d92f63] underline">Xóa</button>
  </div>)}</div>;
}
