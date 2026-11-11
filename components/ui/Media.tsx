/** Image visuals: hero photo, browser window mock and phone mock. */

export function Photo({ src, alt, webp }: { src: string; alt: string; webp?: string }) {
  if (webp) {
    return (
      <picture className="ph__photo">
        <source srcSet={webp} type="image/webp" />
        <img src={src} alt={alt} />
      </picture>
    );
  }
  return (
    <figure className="ph__photo">
      <img src={src} alt={alt} />
    </figure>
  );
}

export function BrowserFrame({ src, url, alt, className }: { src: string; url: string; alt: string; className?: string }) {
  return (
    <figure className={`browser${className ? ` ${className}` : ""}`}>
      <div className="browser__bar"><i></i><i></i><i></i><span>{url}</span></div>
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

export function PhoneFrame({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`phone${className ? ` ${className}` : ""}`}>
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}
