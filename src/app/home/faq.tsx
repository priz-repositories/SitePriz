/* ── FAQ ──────────────────────────────────────────── */
const faqs: [string, string][] = [
  [
    "Um sistema sob medida é acessível para um pequeno negócio?",
    "Sim. Começamos pelo que atende à necessidade principal, sem funcionalidades desnecessárias. Por isso, a implantação parte de R$ 300 e a mensalidade de R$ 79, valores acessíveis para pequenos negócios, com a vantagem de uma solução adaptada à sua rotina.",
  ],
  [
    "Como funciona o pagamento?",
    "50% na aprovação da proposta e 50% após a entrega, quando tudo estiver funcionando conforme o combinado. A partir daí, inicia-se a mensalidade, que cobre hospedagem, backups e suporte. Aceitamos Pix e transferência bancária.",
  ],
  [
    "O que está incluso na mensalidade?",
    "Hospedagem, backups, segurança, correções e até 30 minutos por mês de pequenos ajustes, como alteração de textos, horários ou preços. Novas funcionalidades são orçadas separadamente e iniciadas somente após a sua aprovação.",
  ],
  [
    "Em quanto tempo recebo atendimento?",
    "Respondemos em até 1 dia útil, pelo WhatsApp ou por e-mail. Se o seu sistema ficar fora do ar, priorizamos o atendimento e iniciamos a verificação no mesmo dia, até as 22h. O acompanhamento é remoto, com encontros presenciais no diagnóstico e na entrega para clientes da Grande Florianópolis.",
  ],
  [
    "Preciso contratar um domínio?",
    "Não é obrigatório. Se preferir, publicamos o seu site ou sistema em um endereço provisório gratuito, como suaempresa.priz.com.br. Recomendamos, sempre que possível, um domínio próprio em seu nome (um .com.br custa cerca de R$ 40 por ano), e cuidamos do registro e da migração quando você decidir.",
  ],
  [
    "Quem é dono dos dados e do código?",
    "Os dados do seu negócio são seus e podem ser exportados a qualquer momento. Nos sites institucionais, os arquivos do site são entregues a você em caso de saída. Os sistemas são construídos sobre uma base desenvolvida pela Priz e ficam disponíveis enquanto a mensalidade estiver ativa, sempre com exportação completa dos seus dados.",
  ],
  [
    "Existe fidelidade? Como faço para cancelar?",
    "Não há fidelidade nem multa. Basta nos avisar pelo canal de sua preferência: entregamos os arquivos e uma planilha com todos os seus dados. Se você usava um endereço provisório da Priz, ele redireciona para o seu novo endereço por 90 dias. O domínio próprio permanece registrado em seu nome.",
  ],
  [
    "Como os dados dos meus clientes são protegidos?",
    "Coletamos apenas o necessário para o funcionamento do sistema (em uma agenda, por exemplo, nome, telefone e horário), sem informações sensíveis como dados de saúde. O acesso é protegido por senha, há backups regulares e, em contrato, a Priz atua como operadora dos dados, conforme a LGPD.",
  ],
  [
    "E se eu ainda não souber exatamente do que preciso?",
    "É bastante comum, e é para isso que existe o diagnóstico: uma conversa gratuita de cerca de 30 minutos. Conte-nos como funciona a sua rotina e quais tarefas mais tomam o seu tempo. No diagnóstico gratuito, sugerimos o que vale priorizar e, se houver uma alternativa mais simples que um sistema, nós a indicaremos.",
  ],
];

export default function Faq() {
  return (
    <section id="faq" className="faq">
      <div className="section-heading" data-reveal>
        <h2>Perguntas frequentes</h2>
      </div>
      <div className="faq-list" data-reveal>
        {faqs.map(([question, answer]) => (
          <details key={question} name="faq" className="faq-drawer-item">
            <summary className="faq-drawer-trigger">
              <span>{question}</span>
              <span className="faq-drawer-icon" aria-hidden>
                +
              </span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
