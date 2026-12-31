/** A project cover. Phones and small cards get the 800px copy, big screens the full one. */
export default function Cover({ src, alt, sizes, eager = false }: { src: string; alt: string; sizes: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={`${src.replace(/\.jpg$/, "-800.webp")} 800w, ${src} 1600w`}
      sizes={sizes}
      alt={alt}
      width={1600}
      height={1140}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
    />
  );
}
