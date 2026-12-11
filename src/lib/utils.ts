import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatToman(amountIrr: number): string {
  const toman = Math.round(amountIrr / 10);
  if (toman === 0) return "رایگان";
  return `${toman.toLocaleString("en-US")} تومان`;
}