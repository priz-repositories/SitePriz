"use client";
import { useEffect } from "react";

export default function RevealObserver() {
  useEffect(() => {
    // reduced-motion: o CSS troca o slide por um fade curto, sem deslocamento
    const simple = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            simple.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => simple.observe(el));

    // animações decorativas ([data-anim]) pausam quando saem da tela
    const pauser = new IntersectionObserver((entries) =>
      entries.forEach((entry) => entry.target.classList.toggle("is-paused", !entry.isIntersecting))
    );
    document.querySelectorAll("[data-anim]").forEach((el) => pauser.observe(el));

    return () => {
      simple.disconnect();
      pauser.disconnect();
    };
  }, []);
  return null;
}
