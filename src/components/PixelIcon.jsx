import icons from "../data/icons.js";

/** A pixel drawing, sharp at 20, 40 and 60 pixels. */
export default function PixelIcon({ name, size = 20, className = "" }) {
  return (
    <svg className={`pixel-icon ${className}`.trim()} viewBox="0 0 20 20" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true">
      {icons[name].map(([color, d]) => <path key={color} fill={color} d={d} />)}
    </svg>
  );
}
