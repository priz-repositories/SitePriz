"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { whatsapp } from "./contact";

/* Some em /contato (os canais já estão na página) e na demonstração; nas demais, esconde ao rolar para baixo. */
export default function WhatsappFloat() {
  const path = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let timer: number | undefined;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > 120);
      lastY = y;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setHidden(false), 900); // reaparece quando a rolagem para
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  if (path === "/contato" || path.startsWith("/demo")) return null;
  return (
    <a
      className={`whatsapp-float${hidden ? " is-hidden" : ""}`}
      href={whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com a Priz no WhatsApp"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    </a>
  );
}
