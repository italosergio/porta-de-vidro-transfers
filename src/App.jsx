import { useEffect, useRef, useState } from 'react'
import { WHATS, capitulos, trechos, frota, perguntas } from './data/rotas.js'

const wa = (msg) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`
const WaIcon = () => (<svg viewBox="0 0 32 32" width="28" height="28" fill="#fff" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.3.7 4.5 1.9 6.4L4 29l7.9-2c1.2.7 2.6 1 4.1 1 6.6 0 12-5.3 12-11.9S22.6 3 16 3Zm5.9 16.9c-.3.8-1.6 1.5-2.2 1.6-.6 0-1.3.3-4.3-.9-3.6-1.5-5.9-5-6.1-5.2-.2-.3-1.4-1.9-1.4-3.7s.9-2.6 1.2-3c.3-.3.7-.4 1-.4h.7c.2 0 .5-.1.8.6l1.2 2.8c.1.2.2.5 0 .8l-.6.9c-.2.2-.4.5-.2.9.2.4 1 1.7 2.2 2.7 1.5 1.3 2.7 1.7 3.1 1.9.4.2.6.1.8-.1l1.1-1.3c.3-.3.5-.3.9-.2l2.8 1.3c.4.2.7.3.8.5 0 .1 0 .8-.3 1.4Z"/></svg>)

export default function App() {
  const track = useRef(null)
  const [cap, setCap] = useState(0)
  const [prog, setProg] = useState(0)
  const [trecho, setTrecho] = useState(trechos[0].id)
  const [aberta, setAberta] = useState(0)
  const [form, setForm] = useState({ nome:'', data:'', hora:'', pessoas:'2', voo:'', obs:'' })

  const ir = (i) => {
    const el = track.current; if (!el) return
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' })
  }
  useEffect(() => {
    const el = track.current; if (!el) return
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth
      setProg(max > 0 ? el.scrollLeft / max : 0)
      setCap(Math.min(capitulos.length - 1, Math.round(el.scrollLeft / el.clientWidth)))
    }
    const onWheel = (e) => {
      if (e.target.closest('textarea,select,input,.painel-rola')) return
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { el.scrollLeft += e.deltaY; e.preventDefault() }
    }
    const onKey = (e) => {
      if (e.target.closest('input,textarea,select')) return
      if (e.key === 'ArrowRight') ir(Math.min(capitulos.length - 1, cap + 1))
      if (e.key === 'ArrowLeft') ir(Math.max(0, cap - 1))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    onScroll()
    return () => { el.removeEventListener('scroll', onScroll); el.removeEventListener('wheel', onWheel); window.removeEventListener('keydown', onKey) }
  }, [cap])

  const escolhido = trechos.find(t => t.id === trecho)
  const enviar = (e) => {
    e.preventDefault()
    const msg = `Olá, Porta de Vidro Transfers! Sou ${form.nome || '—'}.\nTrecho: ${escolhido.de} → ${escolhido.para}\nData: ${form.data || 'a definir'}${form.hora ? ' às ' + form.hora : ''}\nPassageiros: ${form.pessoas}${form.voo ? '\nVoo: ' + form.voo : ''}${form.obs ? '\nObs: ' + form.obs : ''}\nPode me passar o valor?`
    window.open(wa(msg), '_blank')
  }
  const campo = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const claro = [1, 2, 4, 5].includes(cap)
  return (
    <div className="jornada">
      <header className={'topo' + (claro ? ' claro' : '')}>
        <button className="marca" onClick={() => ir(0)} aria-label="Voltar à partida">
          <span className="marca-porta" aria-hidden="true" />
          <span>Porta de Vidro<small>TRANSFERS · LENÇÓIS MARANHENSES</small></span>
        </button>
        <nav className="cap-nav" aria-label="Capítulos da viagem">
          {capitulos.map((c, i) => (
            <button key={c} className={i === cap ? 'ativo' : ''} onClick={() => ir(i)}>
              <em>{String(i).padStart(2, '0')}</em>{c}
            </button>
          ))}
        </nav>
        <a className="btn btn-topo" href={wa('Olá, Porta de Vidro Transfers! Quero consultar um transfer.')} target="_blank" rel="noreferrer">Consultar valor</a>
      </header>

      <main className="trilho" ref={track}>
        {/* 00 PARTIDA */}
        <section className="painel partida" aria-label="Partida">
          <img className="fundo" src="/images/janela-estrada.webp" alt="Paisagem dos Lençóis Maranhenses vista pela janela ampla da van, com buritis, dunas e lagoa ao fundo" />
          <div className="veu" />
          <div className="conteudo">
            <p className="kicker">KM 0 · SÃO LUÍS → BARREIRINHAS</p>
            <h1>A porta fecha,<br />o vidro emoldura.</h1>
            <p className="lead">São Luís vira Lençóis sem você trocar de assento: recepção no desembarque, estrada com janela panorâmica e chegada na porta da pousada.</p>
            <div className="acoes">
              <button className="btn btn-cheio" onClick={() => ir(1)}>Ver os trechos →</button>
              <button className="btn btn-vidro" onClick={() => ir(6)}>Pedir valor</button>
            </div>
            <p className="dica">Role para o lado — a viagem é lateral. <span aria-hidden="true">⟶</span></p>
          </div>
        </section>

        {/* 01 TRECHOS */}
        <section className="painel papel" aria-label="Trechos e rotas">
          <div className="conteudo largo painel-rola">
            <p className="kicker tinta">KM 40 · TRECHOS</p>
            <h2>Escolha onde a porta abre.</h2>
            <p className="sub">Toque num trecho: ele já entra no formulário do capítulo final. Valor sempre sob consulta, fechado antes de você embarcar.</p>
            <div className="trechos" role="listbox" aria-label="Trechos disponíveis">
              {trechos.map(t => (
                <button key={t.id} role="option" aria-selected={trecho === t.id} className={'trecho' + (trecho === t.id ? ' sel' : '')} onClick={() => setTrecho(t.id)}>
                  <span className="trecho-rota">{t.de} <b>→</b> {t.para}</span>
                  <span className="trecho-tempo">{t.tempo}</span>
                  <span className="trecho-nota">{t.nota}</span>
                </button>
              ))}
            </div>
            <button className="btn btn-cheio" onClick={() => ir(2)}>Conhecer a frota →</button>
          </div>
        </section>

        {/* 02 FROTA */}
        <section className="painel frota" aria-label="Frota">
          <img className="fundo metade" src="/images/interior-van.webp" alt="Interior da van panorâmica com poltronas, cadeirinha infantil e janelas largas para a paisagem" />
          <div className="conteudo lado painel-rola">
            <p className="kicker tinta">KM 120 · FROTA</p>
            <h2>Vidro grande,<br />estrada calma.</h2>
            {frota.map(f => (
              <article key={f.nome} className="veiculo">
                <h3>{f.nome} <span>{f.lugares}</span></h3>
                <p>{f.detalhe}</p>
              </article>
            ))}
            <p className="sub">Ar-condicionado, cinto em todos os assentos e bagagem fora da cabine — o vidro fica só para a paisagem.</p>
          </div>
        </section>

        {/* 03 COMO FUNCIONA */}
        <section className="painel escuro" aria-label="Como funciona">
          <div className="conteudo largo painel-rola">
            <p className="kicker">KM 180 · COMO FUNCIONA</p>
            <h2>Quatro paradas,<br />zero improviso.</h2>
            <ol className="passos">
              <li><b>01</b><div><h3>Você conta o plano</h3><p>Trecho, data, voo e quantas pessoas são — pelo formulário ou no WhatsApp.</p></div></li>
              <li><b>02</b><div><h3>Valor fechado volta</h3><p>Consulta respondida com valor, horário e ponto de encontro. Sem taxa surpresa depois.</p></div></li>
              <li><b>03</b><div><h3>Placa no desembarque</h3><p>O motorista acompanha o voo e espera com seu nome. Atrasou, a gente espera junto.</p></div></li>
              <li><b>04</b><div><h3>Porta da pousada</h3><p>A viagem termina onde a sua hospedagem começa — mala na mão, sem baldeação.</p></div></li>
            </ol>
            <div className="incluso">
              <div><h3>Entra no transfer</h3><ul><li>Recepção com placa e espera por atraso de voo</li><li>Combustível, pedágios e parada programada</li><li>Cadeirinha infantil, se avisada na reserva</li><li>Água gelada a bordo</li></ul></div>
              <div><h3>Fica fora</h3><ul><li>Passeios e entradas de parque</li><li>Refeições no caminho</li><li>Paradas extras fora do combinado</li><li>Trecho de barco, quando o roteiro pede (combinado à parte)</li></ul></div>
            </div>
          </div>
        </section>

        {/* 04 SEGURANÇA */}
        <section className="painel frota invertida" aria-label="Segurança">
          <img className="fundo metade" src="/images/recepcao-aeroporto.webp" alt="Motorista com placa em branco ao lado da van branca no desembarque do aeroporto ao amanhecer" />
          <div className="conteudo lado painel-rola">
            <p className="kicker tinta">KM 230 · SEGURANÇA</p>
            <h2>Quem dirige<br />conhece a estrada.</h2>
            <ul className="seguranca">
              <li><b>Motorista identificado</b> — nome e foto do veículo chegam no seu WhatsApp antes da saída.</li>
              <li><b>Rota conhecida</b> — MA-402 em todos os horários, com margem calculada para voo e maré.</li>
              <li><b>Veículo revisado</b> — manutenção em dia, cinto em todos os assentos e cadeirinha sob pedido.</li>
              <li><b>Contato direto</b> — você fala com quem opera, no (98) 97001-2213, sem central no meio.</li>
            </ul>
            <button className="btn btn-cheio" onClick={() => ir(5)}>Tirar dúvidas →</button>
          </div>
        </section>

        {/* 05 PERGUNTAS */}
        <section className="painel papel" aria-label="Perguntas frequentes">
          <div className="conteudo largo painel-rola">
            <p className="kicker tinta">KM 260 · PERGUNTAS</p>
            <h2>Antes de fechar a porta.</h2>
            <div className="faq">
              {perguntas.map(([q, a], i) => (
                <div key={q} className={'pergunta' + (aberta === i ? ' aberta' : '')}>
                  <button aria-expanded={aberta === i} onClick={() => setAberta(aberta === i ? -1 : i)}>{q}<span>{aberta === i ? '−' : '+'}</span></button>
                  {aberta === i && <p>{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 RESERVA */}
        <section className="painel reserva" aria-label="Reserva">
          <img className="fundo" src="/images/chegada-rio.webp" alt="Chegada ao entardecer em pousada à beira do rio Preguiças, com 4x4 e malas sendo descarregadas" />
          <div className="veu forte" />
          <div className="conteudo largo painel-rola">
            <p className="kicker">KM 270 · CHEGADA — RESERVA</p>
            <h2>A última porta<br />é a da pousada.</h2>
            <form className="form" onSubmit={enviar}>
              <label>Seu nome<input required value={form.nome} onChange={campo('nome')} placeholder="Como o motorista te chama" /></label>
              <label>Trecho
                <select value={trecho} onChange={e => setTrecho(e.target.value)}>
                  {trechos.map(t => <option key={t.id} value={t.id}>{t.de} → {t.para}</option>)}
                </select>
              </label>
              <label>Data<input type="date" value={form.data} onChange={campo('data')} /></label>
              <label>Hora / pouso<input type="time" value={form.hora} onChange={campo('hora')} /></label>
              <label>Passageiros<input type="number" min="1" max="30" value={form.pessoas} onChange={campo('pessoas')} /></label>
              <label>Voo (se houver)<input value={form.voo} onChange={campo('voo')} placeholder="Ex.: LA 1234" /></label>
              <label className="cheio">Observações<textarea rows="2" value={form.obs} onChange={campo('obs')} placeholder="Cadeirinha, parada extra, mala grande…" /></label>
              <button className="btn btn-cheio cheio" type="submit">Enviar e consultar valor no WhatsApp →</button>
              <p className="form-nota cheio">Abre o WhatsApp (98) 97001-2213 com tudo preenchido. Valor sob consulta, sem compromisso.</p>
            </form>
            <footer className="rodape">
              <span>Porta de Vidro Transfers — conceito fictício</span>
              <button onClick={() => ir(0)}>↩ Voltar à partida</button>
            </footer>
          </div>
        </section>
      </main>

      <div className={'estrada' + (claro ? ' claro' : '')} aria-hidden="true">
        <span className="estrada-linha" />
        <span className="estrada-feita" style={{ width: `${prog * 100}%` }} />
        {capitulos.map((c, i) => <span key={c} className={'marco' + (i <= cap ? ' passado' : '')} style={{ left: `${(i / (capitulos.length - 1)) * 100}%` }} />)}
        <span className="van" style={{ left: `${prog * 100}%` }} />
      </div>
      <div className={'setas' + (claro ? ' claro' : '')}>
        <button aria-label="Capítulo anterior" disabled={cap === 0} onClick={() => ir(cap - 1)}>←</button>
        <span>{String(cap).padStart(2, '0')} / {String(capitulos.length - 1).padStart(2, '0')} · {capitulos[cap]}</span>
        <button aria-label="Próximo capítulo" disabled={cap === capitulos.length - 1} onClick={() => ir(cap + 1)}>→</button>
      </div>

      <a className="wa-float" href={wa('Olá, Porta de Vidro Transfers! Quero consultar um transfer.')} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp (98) 97001-2213"><WaIcon /></a>
    </div>
  )
}
