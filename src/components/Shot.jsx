/** A project screenshot at the size the layout needs. */
export default function Shot({ image, sizes = "100vw", eager = false, className, decorative = false }) {
  return (
    <img
      className={className}
      src={image.src}
      srcSet={`${image.small} 720w, ${image.src} 1440w`}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={decorative ? "" : image.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}
