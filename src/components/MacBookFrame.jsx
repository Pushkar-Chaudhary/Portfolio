import "./MacBookFrame.css";

export default function MacBookFrame({
  src,
  alt,
  compact = false,
  className = "",
  imgProps = {},
  children,
}) {
  return (
    <div
      className={`macbook-frame${compact ? " macbook-frame--compact" : ""}${className ? ` ${className}` : ""}`}
    >
      <div className="macbook-lid">
        <div className="macbook-notch" aria-hidden="true">
          <span className="macbook-camera" />
        </div>
        <div className="macbook-screen">
          {src ? (
            <img src={src} alt={alt} {...imgProps} />
          ) : (
            children
          )}
        </div>
      </div>

      <div className="macbook-base" aria-hidden="true">
        <span className="macbook-hinge" />
        <span className="macbook-lip" />
      </div>
    </div>
  );
}
