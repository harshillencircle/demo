// use tailwind-merge and clsx for merging tailwind classes
import { twMerge } from "tailwind-merge";
import { clsx } from "clsx";

export function cn(...inputs: Parameters<typeof clsx>) {
    return twMerge(clsx(inputs));
}