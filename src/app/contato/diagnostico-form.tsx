"use client";

import { useState } from "react";
import { email, whatsappNumber } from "../contact";
import styles from "./form.module.css";

/* Sem servidor: monta a mensagem e abre o WhatsApp ou o e-mail de quem preenche. */
export default function DiagnosticoForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = [
      "Olá, gostaria de solicitar um diagnóstico gratuito.",
      `Nome: ${f.get("nome")}`,
      `Negócio: ${f.get("negocio")}`,
      `O que mais consome o tempo: ${f.get("rotina")}`,
    ].join("\n");
    if (f.get("canal") === "email") {
      // mailto na mesma aba: abre o programa de e-mail sem deixar aba em branco
      location.href = `mailto:${email}?subject=${encodeURIComponent("Diagnóstico gratuito")}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
    setSent(true);
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <h2 className={styles.title}>Solicitar diagnóstico gratuito</h2>
      <label className={styles.field}>
        <span>Seu nome</span>
        <input name="nome" required autoComplete="name" maxLength={80} />
      </label>
      <label className={styles.field}>
        <span>Tipo de negócio</span>
        <input name="negocio" required placeholder="Ex.: barbearia, clínica, oficina" maxLength={80} />
      </label>
      <label className={styles.field}>
        <span>O que mais consome o tempo da sua rotina?</span>
        <textarea name="rotina" required rows={4} maxLength={600} />
      </label>
      <fieldset className={styles.channels}>
        <legend>Prefiro continuar por</legend>
        <label>
          <input type="radio" name="canal" value="whatsapp" defaultChecked /> WhatsApp
        </label>
        <label>
          <input type="radio" name="canal" value="email" /> E-mail
        </label>
      </fieldset>
      <p className={styles.note}>
        Ao clicar em enviar, o WhatsApp ou o seu e-mail será aberto com a mensagem já escrita; basta
        confirmar o envio. Respondemos em até 1 dia útil. Não inclua dados sensíveis, como
        informações de saúde.
      </p>
      <button type="submit" className="button button-light">
        Enviar mensagem <span>↗</span>
      </button>
      <p className={styles.note} role="status" aria-live="polite">
        {sent && (
          <>
            Abrimos o aplicativo escolhido com a mensagem pronta. Se nada aconteceu, escreva para{" "}
            <a href={`mailto:${email}`} style={{ color: "var(--ink)", textDecoration: "underline" }}>
              {email}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
