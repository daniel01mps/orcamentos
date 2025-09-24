import type { TQuoteInput } from "../schemas.js";
export function calcQuote(input: TQuoteInput) {
  const lines = input.items.map(it => {
    const base = it.quantity * it.unitPrice;
    const discP = it.discountPercent ? (base * it.discountPercent) / 100 : 0;
    const discV = it.discountValue ?? 0;
    const total = Math.max(0, base - discP - discV);
    return { ...it, lineTotal: round(total) };
  });
  const subtotal = round(lines.reduce((s,l)=>s+l.lineTotal,0));
  const totalDiscount = round(input.headerDiscountValue ?? 0);
  const total = round(Math.max(0, subtotal - totalDiscount));
  return { lines, subtotal, totalDiscount, total };
}
function round(n:number){ return Math.round(n*100)/100; }