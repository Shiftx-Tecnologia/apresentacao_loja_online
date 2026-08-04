// Slide 2 — O problema: por que estar online importa
// PLACEHOLDER — validar todos os dados abaixo antes de apresentar ao cliente
const content = {
  label: 'O Problema',
  headline: 'Quem não está online não existe\npara boa parte dos compradores.',
  stats: [
    {
      number: '73%',
      description: 'dos consumidores pesquisam online antes de comprar',
      color: '#7C3AED',
      borderColor: 'rgba(124,58,237,0.3)',
      bg: 'rgba(124,58,237,0.07)',
    },
    {
      number: '62%',
      description: 'das decisões de compra começam no celular',
      color: '#06B6D4',
      borderColor: 'rgba(6,182,212,0.3)',
      bg: 'rgba(6,182,212,0.06)',
    },
    {
      number: '185 bi',
      prefix: 'R$',
      description: 'movimentados no e-commerce brasileiro',
      color: '#7C3AED',
      borderColor: 'rgba(124,58,237,0.25)',
      bg: 'rgba(124,58,237,0.06)',
    },
  ],
  statement:
    'O concorrente que está online aparece primeiro na hora da decisão — e fica na cabeça do cliente.',
  slideCount: '2 de 10',
};

export default function Slide02Problema() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col"
      style={{ background: '#08090F' }}
    >
      {/* Gradiente sutil no topo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% -10%, rgba(124,58,237,0.18) 0%, transparent 55%)',
        }}
      />

      <div className="relative z-10 flex flex-col h-full px-[8vw] py-[5.5vh]">
        {/* Cabeçalho */}
        <div className="mb-[3.5vh]">
          <p
            className="font-body font-semibold tracking-widest uppercase mb-[1.2vh]"
            style={{ fontSize: '1vw', color: '#7C3AED' }}
          >
            {content.label}
          </p>
          <h2
            className="font-display font-black text-text leading-tight"
            style={{ fontSize: '3.2vw', whiteSpace: 'pre-line' }}
          >
            {content.headline}
          </h2>
        </div>

        {/* Cards de estatísticas — lado a lado */}
        <div className="flex gap-[1.8vw] flex-1">
          {/* Card 1 — 73% */}
          <div
            className="flex-1 flex flex-col justify-center px-[2.5vw] py-[3vh] rounded-[0.8vw]"
            style={{
              background: content.stats[0].bg,
              border: `1px solid ${content.stats[0].borderColor}`,
            }}
          >
            <div
              className="font-display font-black leading-none"
              style={{ fontSize: '7.5vw', color: content.stats[0].color }}
            >
              {content.stats[0].number}
            </div>
            <p
              className="font-body text-muted mt-[1.5vh]"
              style={{ fontSize: '1.45vw', lineHeight: 1.4 }}
            >
              {content.stats[0].description}
            </p>
            {/* PLACEHOLDER — validar dado antes de apresentar */}
          </div>

          {/* Card 2 — 62% */}
          <div
            className="flex-1 flex flex-col justify-center px-[2.5vw] py-[3vh] rounded-[0.8vw]"
            style={{
              background: content.stats[1].bg,
              border: `1px solid ${content.stats[1].borderColor}`,
            }}
          >
            <div
              className="font-display font-black leading-none"
              style={{ fontSize: '7.5vw', color: content.stats[1].color }}
            >
              {content.stats[1].number}
            </div>
            <p
              className="font-body text-muted mt-[1.5vh]"
              style={{ fontSize: '1.45vw', lineHeight: 1.4 }}
            >
              {content.stats[1].description}
            </p>
            {/* PLACEHOLDER — validar dado antes de apresentar */}
          </div>

          {/* Card 3 — R$ 185 bi */}
          <div
            className="flex-1 flex flex-col justify-center px-[2.5vw] py-[3vh] rounded-[0.8vw]"
            style={{
              background: content.stats[2].bg,
              border: `1px solid ${content.stats[2].borderColor}`,
            }}
          >
            <div
              className="font-display font-black leading-tight"
              style={{ color: content.stats[2].color }}
            >
              <span style={{ fontSize: '2.8vw' }}>{content.stats[2].prefix} </span>
              <span style={{ fontSize: '6vw' }}>{content.stats[2].number}</span>
            </div>
            <p
              className="font-body text-muted mt-[1.5vh]"
              style={{ fontSize: '1.45vw', lineHeight: 1.4 }}
            >
              {content.stats[2].description}
            </p>
            {/* PLACEHOLDER — validar dado antes de apresentar */}
          </div>
        </div>

        {/* Declaração final */}
        <div
          className="mt-[3vh] pt-[2.5vh]"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          <p
            className="font-body text-muted"
            style={{ fontSize: '1.55vw', lineHeight: 1.5 }}
          >
            {content.statement}
          </p>
        </div>
      </div>

      <div
        className="absolute bottom-[3vh] right-[4vw] font-body text-muted"
        style={{ fontSize: '1.1vw' }}
      >
        {content.slideCount}
      </div>
    </div>
  );
}
