import { useEffect, useState } from "react";
import { FaArrowUpRightFromSquare, FaXmark } from "react-icons/fa6";
import moments from "../data/moments.js";

export default function BeyondCode() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section id="beyond-code" className="beyond-code" aria-labelledby="beyond-code-title">
      <header className="beyond-code__header">
        <div>
          <span className="section-kicker">Personal archive</span>
          <h2 id="beyond-code-title">Beyond the Code</h2>
        </div>
        <p>Small moments from college, the workspace, and the places in between.</p>
      </header>

      {moments.length ? (
        <div className="moments-grid">
          {moments.map((moment, index) => (
            <button
              className={`moment-item moment-item--${index % 5}`}
              key={`${moment.src}-${moment.caption || index}`}
              type="button"
              onClick={() => setSelected(moment)}
              aria-label={`View photograph: ${moment.alt}`}
            >
              <img src={moment.src} alt={moment.alt} loading="lazy" decoding="async" />
              {(moment.caption || moment.date) && (
                <span className="moment-caption">
                  <span>{moment.caption}</span><time>{moment.date}</time>
                </span>
              )}
            </button>
          ))}
        </div>
      ) : (
        <div className="moments-empty">
          <span className="moments-empty__mark" aria-hidden="true">—</span>
          <div>
            <h3>A space for the moments around the work.</h3>
            <p>Add your photos to <code>src/assets/moments</code>. The gallery picks them up automatically.</p>
          </div>
          <FaArrowUpRightFromSquare aria-hidden="true" />
        </div>
      )}

      {selected && (
        <div className="moment-lightbox" role="dialog" aria-modal="true" aria-label={selected.alt} onClick={() => setSelected(null)}>
          <button className="moment-lightbox__close" type="button" onClick={() => setSelected(null)} aria-label="Close photograph">
            <FaXmark aria-hidden="true" />
          </button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={selected.src} alt={selected.alt} />
            {(selected.caption || selected.date) && <figcaption>{selected.caption}<time>{selected.date}</time></figcaption>}
          </figure>
        </div>
      )}
    </section>
  );
}
