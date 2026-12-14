import type { Metadata } from "next";
import Link from "next/link";
import { email, instagram } from "../contact";

export const metadata: Metadata = {
  title: "Termos de serviço",
  alternates: { canonical: "/termos" },
  description:
    "Escopo combinado por escrito, pagamento em duas etapas e regras de saída claras para sistemas sob medida e sites da Priz.",
};

const whatsapp =
  "https://wa.me/5548996356844?text=Ol%C3%A1%2C%20estou%20vendo%20os%20termos%20da%20Priz%20e%20gostaria%20de%20tirar%20uma%20d%C3%BAvida.";

export default function TermosPage() {
  return (
    <main className="subpage-container">
      <div className="subpage-header">
        <p className="eyebrow">Transparência</p>
        <h1 className="subpage-title">Termos de serviço</h1>
        <p className="subpage-lead">
          Escopo combinado por escrito, pagamento em duas etapas e regras de saída claras.
          Atualizado em 25 de novembro de 2026.
        </p>
      </div>

      <div className="subpage-body">
        {/* Seção 1 */}
        <section className="subpage-section">
          <h2>1. Quem somos e o que fazemos</h2>
          {/* TODO: incluir razão social e CNPJ quando houver */}
          <p>
            Priz · Florianópolis/SC. A Priz desenvolve sistemas sob medida e sites para pequenos
            negócios, com atendimento presencial na Grande Florianópolis e remoto em todo o
            Brasil.
          </p>
          <p>
            Os sistemas atendem a rotinas como agendamento, acompanhamento de serviços, pedidos
            e estoque e orçamentos. Os sites institucionais apresentam o seu negócio e ajudam
            clientes a encontrá-lo. Você fala diretamente com quem executa o trabalho.
          </p>
        </section>

        {/* Seção 2 */}
        <section className="subpage-section">
          <h2>2. Pagamentos e prazos</h2>
          <div className="subpage-card">
            <h3>Implantação</h3>
            <p>
              Pagamento em duas etapas: <strong>50% na aprovação da proposta</strong> e{" "}
              <strong>50% na entrega aprovada</strong>, depois que você testar e confirmar que
              tudo funciona conforme o combinado.
            </p>
          </div>
          <div className="subpage-card">
            <h3>Mensalidade</h3>
            <p>
              Cobre hospedagem, backups, segurança, correções e até 30 minutos por mês de
              pequenos ajustes. <strong>Sem fidelidade e sem multa:</strong> você pode cancelar a
              qualquer momento, avisando pelo canal de sua preferência.
            </p>
          </div>
        </section>

        {/* Seção 3 */}
        <section className="subpage-section">
          <h2>3. Dados, arquivos e saída</h2>
          <p>Você nunca fica sem acesso às informações do seu negócio:</p>
          <ul className="subpage-list">
            <li>
              <span className="check">✓</span>
              <span>
                <strong>Dados são seus:</strong> os dados do seu negócio podem ser exportados a
                qualquer momento.
              </span>
            </li>
            <li>
              <span className="check">✓</span>
              <span>
                <strong>Sites institucionais:</strong> os arquivos do site são entregues a você
                em caso de saída.
              </span>
            </li>
            <li>
              <span className="check">✓</span>
              <span>
                <strong>Sistemas:</strong> funcionam sobre uma base desenvolvida pela Priz e
                ficam disponíveis enquanto a mensalidade estiver ativa. Ao cancelar, entregamos
                todos os seus dados em planilha.
              </span>
            </li>
            <li>
              <span className="check">✓</span>
              <span>
                <strong>Domínio próprio:</strong> fica sempre registrado em seu nome.
              </span>
            </li>
            <li>
              <span className="check">✓</span>
              <span>
                <strong>Endereço provisório gratuito</strong> (como suaempresa.priz.com.br):
                após a saída, redireciona para o seu novo endereço por 90 dias. A Priz pode
                retirá-lo do ar em caso de inadimplência ou uso indevido.
              </span>
            </li>
          </ul>
        </section>

        {/* Seção 4 */}
        <section className="subpage-section">
          <h2>4. Aprovação, ajustes e atendimento</h2>
          <p>
            Nada é publicado sem o seu aval. Apresentamos prévias navegáveis antes de colocar o
            trabalho no ar.
          </p>
          <p>
            Os ajustes combinados no início estão inclusos até o alinhamento final. Novas
            funcionalidades que fujam do combinado são orçadas à parte e iniciadas somente após
            a sua aprovação.
          </p>
          <p>
            Respondemos em até 1 dia útil. Se o seu sistema ficar fora do ar, priorizamos o
            atendimento e iniciamos a verificação no mesmo dia, até as 22h.
          </p>
        </section>

        {/* Seção 5 */}
        <section className="subpage-section">
          <h2>5. Privacidade e sigilo</h2>
          <ul className="subpage-list">
            <li>
              <span className="check">✓</span>
              <span>
                <strong>Sigilo:</strong> dados do seu negócio, rotinas internas e acessos não são
                compartilhados com terceiros.
              </span>
            </li>
            <li>
              <span className="check">✓</span>
              <span>
                <strong>Uso exclusivo:</strong> as informações recebidas servem unicamente para
                executar o serviço contratado.
              </span>
            </li>
            <li>
              <span className="check">✓</span>
              <span>
                <strong>Senhas temporárias:</strong> se for necessário compartilhar algum acesso
                para configuração, orientamos a troca da senha logo após a conclusão.
              </span>
            </li>
            <li>
              <span className="check">✓</span>
              <span>
                <strong>Estatísticas do site:</strong> somente após o seu aceite, usamos o Google
                Analytics para saber quantas pessoas visitam o site. Detalhes na{" "}
                <Link href="/privacidade" style={{ color: "var(--hi)" }}>
                  Política de Privacidade e Cookies
                </Link>
                .
              </span>
            </li>
          </ul>
        </section>

        {/* Seção 6 */}
        <section className="subpage-section">
          <h2>6. Canais oficiais</h2>
          <p>
            Nosso contato direto para dúvidas, orçamentos e suporte:
          </p>
          <ul className="subpage-list">
            <li>
              <span className="check">→</span>
              <span>
                <strong>WhatsApp:</strong>{" "}
                <a href={whatsapp} target="_blank" rel="noreferrer" style={{ color: "var(--hi)" }}>
                  (48) 99635-6844
                </a>
              </span>
            </li>
            <li>
              <span className="check">→</span>
              <span>
                <strong>E-mail:</strong>{" "}
                <a href={`mailto:${email}`} style={{ color: "var(--hi)" }}>
                  {email}
                </a>
              </span>
            </li>
            <li>
              <span className="check">→</span>
              <span>
                <strong>Instagram:</strong>{" "}
                <a href={instagram} target="_blank" rel="noreferrer" style={{ color: "var(--hi)" }}>
                  @priz.oficial
                </a>
              </span>
            </li>
          </ul>
        </section>

        <div className="subpage-cta-box">
          <h3>Quer iniciar um projeto com segurança?</h3>
          <p>
            Chame pelo WhatsApp, Instagram ou e-mail. Esclarecemos suas dúvidas e alinhamos o escopo antes de iniciar.
          </p>
          <Link className="button button-light" href="/contato">
            Falar com a Priz <span>↗</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
