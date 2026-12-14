/** Image visuals: hero photo, browser window mock and phone mock. */
import { cn } from "@/lib/cn";

const PHOTO = "block overflow-hidden rounded-3xl shadow-[0_40px_80px_-40px_#1a2f3f80]";
const PHOTO_IMG = "aspect-[5/4] w-full object-cover";

export function Photo({ src, alt, webp }: { src: string; alt: string; webp?: string }) {
  if (webp) {
    return (
      <picture className={PHOTO}>
        <source srcSet={webp} type="image/webp" />
        <img className={PHOTO_IMG} src={src} alt={alt} />
      </picture>
    );
  }
  return (
    <figure className={PHOTO}>
      <img className={PHOTO_IMG} src={src} alt={alt} />
    </figure>
  );
}

export function BrowserFrame({ src, url, alt, className }: { src: string; url: string; alt: string; className?: string }) {
  return (
    <figure className={cn("m-0 w-full overflow-hidden rounded-[14px] border border-line-2 bg-white shadow-[0_40px_80px_-40px_#1a2f3f80]", className)}>
      <div className="flex items-center gap-1.5 border-b border-line bg-[#eef1f4] px-3.5 py-2.5">
        <i className="size-2.5 rounded-full bg-[#e8a0a5]"></i>
        <i className="size-2.5 rounded-full bg-[#d6dce2]"></i>
        <i className="size-2.5 rounded-full bg-[#d6dce2]"></i>
        <span className="ml-3 max-w-[280px] flex-1 rounded-md bg-white px-2.5 py-1 text-[12px] text-ink-2">{url}</span>
      </div>
      <img className="block w-full" src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

/** Phone mock. Override the size with className (radius of the screen follows via [&_img]). */
export function PhoneFrame({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={cn("m-0 w-[240px] rounded-[38px] bg-navy-deep p-[9px] shadow-[0_40px_70px_-30px_#0f1d29aa,inset_0_0_0_2px_#2c3e50]", className)}>
      <img className="block w-full rounded-[30px]" src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

/**
 * Hero illustration for product pages (Advisory, Events, Solution Architecture).
 * One treatment everywhere: frameless art on the page, same caption underneath.
 * `wide` lets a landscape image spill a little past its column so it carries
 * the same visual weight as the squarer ones beside a tall headline.
 */
export function HeroArt({ name, width, height, alt, caption, wide = false }: {
  name: string; width: number; height: number; alt: string; caption: string; wide?: boolean;
}) {
  return (
    <figure className={cn("m-0", wide && "-mr-[14%] upto-960:mr-0")}>
      <picture>
        <source srcSet={`/assets/img/${name}.webp`} type="image/webp" />
        <img src={`/assets/img/${name}.png`} width={width} height={height} alt={alt} fetchPriority="high"
          className="mx-auto h-auto w-full max-w-[580px] data-[wide]:max-w-none" data-wide={wide || undefined} />
      </picture>
      <figcaption className="mt-4 text-center text-[12px] tracking-[.02em] text-ink-2">{caption}</figcaption>
    </figure>
  );
}
