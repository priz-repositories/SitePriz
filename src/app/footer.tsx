import Link from "next/link";
import { email, instagram, whatsapp } from "./contact";
import { CookiePrefsButton } from "./cookie-consent";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <Link href="/">
          <img src="/priz-logo.svg" alt="Priz" className="footer-logo" width={579} height={299} />
        </Link>
      </div>
      <div className="footer-links">
        <div>
          <b>Explorar</b>
          <Link href="/sobre">Sobre a Priz</Link>
          <Link href="/contato">Falar com a Priz</Link>
          <Link href="/#solucoes">Soluções</Link>
          <Link href="/#projetos">Projetos</Link>
          <Link href="/#precos">Valores</Link>
          <Link href="/#processo">Como funciona</Link>
          <Link href="/termos">Termos de serviço</Link>
          <Link href="/privacidade">Privacidade & cookies</Link>
          <CookiePrefsButton className="footer-link-button" />
        </div>
        <div>
          <b>Falar com a Priz</b>
          <Link href="/contato">Página de Contatos ↗</Link>
          <a href={whatsapp} target="_blank" rel="noreferrer">
            WhatsApp ↗
          </a>
          <a href={instagram} target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
          <a href={`mailto:${email}`}>{email}</a>
          <span>Atendimento remoto para todo o Brasil</span>
        </div>
        <div>
          <b>Por aqui</b>
          <Link href="/#faq">Dúvidas frequentes</Link>
          <Link href="/">Voltar ao início ↑</Link>
          <span>Florianópolis · SC</span>
        </div>
      </div>
      <div className="footer-bottom">
        {/* TODO: incluir razão social e CNPJ quando houver */}
        <span>© 2026 Priz · Florianópolis/SC. Todos os direitos reservados.</span>
        <span>Sistemas sob medida e sites para pequenos negócios.</span>
      </div>
    </footer>
  );
}
