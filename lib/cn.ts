import { twMerge } from "tailwind-merge";

/** Join class names, dropping falsy values; later Tailwind classes override earlier conflicting ones. */
export const cn = (...classes: (string | false | null | undefined)[]) => twMerge(classes.filter(Boolean).join(" "));
