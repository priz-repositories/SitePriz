"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import s from "./agenda.module.css";

const services = [
  { id: "corte", name: "Corte", dur: 30, price: 50 },
  { id: "barba", name: "Barba", dur: 30, price: 40 },
  { id: "combo", name: "Corte e barba", dur: 60, price: 80 },
  { id: "sobrancelha", name: "Sobrancelha", dur: 30, price: 20 },
];
const pros = ["Rafael", "Bruno"];
const names = ["Carlos M.", "André L.", "Paulo R.", "Tiago S.", "Lucas P.", "Daniel F."];
const slots = Array.from({ length: 18 }, (_, i) => 540 + i * 30); // 09:00 a 17:30

type Appt = { id: number; pro: number; day: number; start: number; dur: number; service: string; name: string; done: boolean };
type Day = { label: string; long: string };

const hm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const mask = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length < 3) return d.length ? `(${d}` : "";
  const n = d.length > 10 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, n)}${d.length > 6 ? "-" + d.slice(n) : ""}`;
};
const brl = (n: number) => `R$ ${n},00`;

// ponytail: agendamentos fictícios por regra fixa; sem backend, tudo some ao recarregar
function seed(): Appt[] {
  const list: Appt[] = [];
  for (let d = 0; d < 7; d++)
    for (let p = 0; p < 2; p++)
      [540 + ((d + p) % 3) * 30, 660, 870 + (p % 2) * 30, 960].forEach((start, i) =>
        list.push({ id: list.length, pro: p, day: d, start, dur: 30, service: services[(i + p) % 2].name, name: names[(d + p + i) % names.length], done: d === 0 && start < 600 }),
      );
  return list;
}

export default function Agenda() {
  const [days, setDays] = useState<Day[]>([]);
  const [appts, setAppts] = useState<Appt[]>([]);
  const [tab, setTab] = useState<"cliente" | "painel">("cliente");
  const [svc, setSvc] = useState(0);
  const [pro, setPro] = useState(0);
  const [day, setDay] = useState(0);
  const [start, setStart] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState<Appt | null>(null);
  const [pDay, setPDay] = useState(0);

  // datas geradas só no cliente, depois da hidratação
  useEffect(() => {
    const now = new Date();
    setDays(
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
        return {
          label: i === 0 ? "Hoje" : d.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", ""),
          long: d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }),
        };
      }),
    );
    setAppts(seed());
  }, []);

  const service = services[svc];
  const busy = (p: number, d: number, st: number, dur: number) =>
    appts.some((a) => a.pro === p && a.day === d && st < a.start + a.dur && a.start < st + dur) || st + dur > 1080;
  const phoneOk = phone.replace(/\D/g, "").length >= 10;

  function confirm(e: React.FormEvent) {
    e.preventDefault();
    if (start === null || !name.trim() || !phoneOk) return;
    const a: Appt = { id: appts.length, pro, day, start, dur: service.dur, service: service.name, name: name.trim(), done: false };
    setAppts([...appts, a]);
    setDone(a);
    setPDay(day);
  }

  function reset() {
    setDone(null);
    setStart(null);
    setName("");
    setPhone("");
  }

  if (!days.length) return <main className={s.page}><p className={s.muted}>Carregando…</p></main>;

  const dayAppts = appts.filter((a) => a.day === pDay);
  const concluded = dayAppts.filter((a) => a.done).length;

  return (
    <>
      <div className={s.banner}>
        <span>Demonstração · dados fictícios · nada é salvo</span>
        <span className={s.links}>
          <Link href="/">Voltar para a Priz</Link>
          <Link href="/contato">Quero um sistema assim</Link>
        </span>
      </div>
      <main className={s.page}>
        <svg className={s.orbit} viewBox="0 0 560 360" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
          <ellipse cx="280" cy="180" rx="270" ry="110" transform="rotate(-14 280 180)" />
          <ellipse cx="280" cy="180" rx="190" ry="70" transform="rotate(-14 280 180)" />
          <circle cx="478" cy="132" r="3" fill="currentColor" />
        </svg>
        <header className={s.head}>
          <p className={s.eyebrow}>Barbearia Exemplo</p>
          <h1>Agenda online</h1>
          <p className={s.note}>
            Exemplo de uma barbearia; a mesma solução se adapta a clínicas, salões, consultórios e estúdios.
            Marque um horário como cliente e depois veja como ele aparece para o estabelecimento.
          </p>
        </header>

        <div role="tablist" aria-label="Visões da demonstração" className={s.tabs}>
          {([["cliente", "Visão do cliente"], ["painel", "Visão do estabelecimento"]] as const).map(([id, label]) => (
            <button key={id} role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls={`panel-${id}`} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>

        {tab === "cliente" ? (
          <section role="tabpanel" id="panel-cliente" aria-labelledby="tab-cliente" className={s.card}>
            {done ? (
              <div role="status" className={s.ok}>
                <h2>Horário confirmado</h2>
                <p>
                  {done.name}, seu horário está reservado: <strong>{done.service}</strong> com {pros[done.pro]}, {days[done.day].long}, às {hm(done.start)}.
                </p>
                <div className={s.bubble}>
                  <small>Prévia do lembrete por WhatsApp · na versão real</small>
                  <p>Olá, {done.name}! Lembramos do seu horário amanhã às {hm(done.start)} com {pros[done.pro]}. Responda 1 para confirmar ou 2 para remarcar.</p>
                </div>
                <div className={s.row}>
                  <button className={s.btn} onClick={() => setTab("painel")}>Ver na visão do estabelecimento</button>
                  <button className={s.ghost} onClick={reset}>Fazer outro agendamento</button>
                </div>
              </div>
            ) : (
              <form onSubmit={confirm}>
                <fieldset>
                  <legend>1. Serviço</legend>
                  <div className={s.grid2}>
                    {services.map((v, i) => (
                      <button type="button" key={v.id} className={s.chip} aria-pressed={svc === i} onClick={() => { setSvc(i); setStart(null); }}>
                        <span>{v.name}</span>
                        <small>{v.dur} min · {brl(v.price)}</small>
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend>2. Profissional</legend>
                  <div className={s.grid2}>
                    {pros.map((p, i) => (
                      <button type="button" key={p} className={s.chip} aria-pressed={pro === i} onClick={() => { setPro(i); setStart(null); }}>{p}</button>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend>3. Dia</legend>
                  <div className={s.days}>
                    {days.map((d, i) => (
                      <button type="button" key={i} className={s.chip} aria-pressed={day === i} aria-label={d.long} onClick={() => { setDay(i); setStart(null); }}>
                        {d.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend>4. Horário</legend>
                  <div className={s.slots}>
                    {slots.map((st) => {
                      const off = busy(pro, day, st, service.dur);
                      return (
                        <button type="button" key={st} className={s.chip} disabled={off} aria-pressed={start === st} aria-label={`${hm(st)}${off ? ", ocupado" : ""}`} onClick={() => setStart(st)}>
                          {hm(st)}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                <fieldset>
                  <legend>5. Seus dados</legend>
                  <label>
                    Nome
                    <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
                  </label>
                  <label>
                    Telefone
                    <input value={phone} onChange={(e) => setPhone(mask(e.target.value))} maxLength={15} type="tel" inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" required />
                  </label>
                  <p className={s.muted}>Pedimos apenas nome e telefone, para enviar o lembrete.</p>
                </fieldset>
                <button className={s.btn} type="submit" disabled={start === null || !name.trim() || !phoneOk}>
                  Confirmar horário
                </button>
                {start === null && <p className={s.muted} role="note">Escolha um horário livre para continuar.</p>}
              </form>
            )}
          </section>
        ) : (
          <section role="tabpanel" id="panel-painel" aria-labelledby="tab-painel" className={s.card}>
            <p className={s.muted + " " + s.sub}>É assim que você e sua equipe veem a agenda do dia.</p>
            <div className={s.days}>
              {days.map((d, i) => (
                <button key={i} className={s.chip} aria-pressed={pDay === i} aria-label={d.long} onClick={() => setPDay(i)}>{d.label}</button>
              ))}
            </div>
            <h2>{days[pDay].long}</h2>
            <p className={s.count} aria-live="polite">
              <strong>{dayAppts.length}</strong> {dayAppts.length === 1 ? "atendimento" : "atendimentos"} · <strong>{concluded}</strong> {concluded === 1 ? "concluído" : "concluídos"}
            </p>
            {pros.map((p, pi) => (
              <div key={p} className={s.pro}>
                <h3>{p}</h3>
                <ul>
                  {dayAppts
                    .filter((a) => a.pro === pi)
                    .sort((a, b) => a.start - b.start)
                    .map((a) => (
                      <li key={a.id} className={a.done ? s.finished : undefined}>
                        <span className={s.time}>{hm(a.start)}</span>
                        <span className={s.who}>
                          {a.name}
                          <small>{a.service} · {a.dur} min</small>
                        </span>
                        {a.done ? (
                          <span className={s.tag}>Concluído</span>
                        ) : (
                          <button className={s.ghost} aria-label={`Marcar como concluído: ${a.name}, ${hm(a.start)}`} onClick={() => setAppts(appts.map((x) => (x.id === a.id ? { ...x, done: true } : x)))}>
                            Marcar como concluído
                          </button>
                        )}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </section>
        )}
        <div className={s.cta}>
          <Link href="/contato" className="button button-light">Quero uma agenda assim para o meu negócio</Link>
        </div>
      </main>
    </>
  );
}
