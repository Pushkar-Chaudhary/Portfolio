import Typed from "typed.js";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function TypingText() {
  const el = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !el.current) return undefined;

    const typed = new Typed(el.current, {
      strings: [
        "Frontend Developer & Aspiring Software Engineer",
        "MERN Stack Builder",
        "BCA Student in Nepal",
      ],
      typeSpeed: 42,
      backSpeed: 24,
      backDelay: 2200,
      startDelay: 350,
      loop: true,
      showCursor: false,
      smartBackspace: true,
    });

    return () => typed.destroy();
  }, [reducedMotion]);

  return (
    <span className="typing-role" ref={el}>
      {reducedMotion ? "Frontend Developer & Aspiring Software Engineer" : null}
    </span>
  );
}
