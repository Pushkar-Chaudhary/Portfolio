import { useState } from "react";
import { storeys } from "../data/site.js";

/** The parts of the stack. Pointing at one opens it. */
export default function StackList() {
  const [chosen, setChosen] = useState(0);
  return (
    <ul className="stack-list">
      {storeys.map((part, index) => (
        <li key={part.id} data-active={chosen === index}>
          <button
            type="button"
            aria-expanded={chosen === index}
            aria-controls={`part-${part.id}`}
            onClick={() => setChosen(index)}
            onPointerEnter={(event) => event.pointerType === "mouse" && setChosen(index)}
            onFocus={() => setChosen(index)}
          >
            {part.name}
          </button>
          <div className="stack-body" id={`part-${part.id}`}>
            <p><strong>{part.practice}.</strong> {part.tools.map((tool) => tool.name).join(", ")}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
