// Slide 5 — Tráfego orgânico vs tráfego pago
const content = {
  label: 'Estratégia de Tráfego',
  headline: 'Dois canais, uma estratégia.',
  organic: {
    tag: 'Orgânico',
    tagline: 'Construção de longo prazo',
    items: [
      'SEO — aparecer no Google naturalmente',
      'Conteúdo nas redes sociais',
      'Google Meu Negócio',
      'Resultado mais lento para começar',
      'Não some quando o investimento para',
    ],
    icon: '↑',
  },
  paid: {
    tag: 'Pago',
    tagline: 'Aceleração imediata',
    items: [
      'Meta Ads (Instagram e Facebook)',
      'Google Ads (busca e display)',
      'Resultado rápido e mensurável',
      'Ótimo para lançamentos e promoções',
      'Para quando o investimento para',
    ],
    icon: '→',
  },
  conclusion: 'Não é escolher um ou outro. É orgânico pra construir + pago pra acelerar.',
  slideCount: '5 de 10',
};

export default function Slide05Trafego() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col"
      style={{ background: '#08090F' }}
    >
      {/* Gradientes decorativos */}
      <div
        className="absolute left-0 top-0 h-full"
        style={{
          width: '50%',
          background: 'radial-gradient(ellipse at 0% 50%, rgba(124,58,237,0.06) 0%, transparent 60%)',
        }}
      />
      <div
        className="absolute right-0 top-0 h-full"
        style={{
          width: '50%',
          background: 'radial-gradient(ellipse at 100% 50%, rgba(6,182,212,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 flex flex-col h-full px-[8vw] py-[5vh]">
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
            style={{ fontSize: '3.2vw' }}
          >
            {content.headline}
          </h2>
        </div>

        {/* Duas colunas */}
        <div className="flex gap-[2vw] flex-1">
          {/* Orgânico */}
          <div
            className="flex-1 flex flex-col px-[2.5vw] py-[3vh] rounded-[0.8vw]"
            style={{
              background: 'rgba(124,58,237,0.07)',
              border: '1px solid rgba(124,58,237,0.3)',
            }}
          >
            {/* Ícone / tag */}
            <div className="flex items-center gap-[1vw] mb-[2.5vh]">
              <div
                className="rounded-[0.5vw] flex items-center justify-center font-display font-black text-white"
                style={{
                  width: '3vw',
                  height: '3vw',
                  background: '#7C3AED',
                  fontSize: '1.5vw',
                }}
              >
                {content.organic.icon}
              </div>
              <div>
                <div
                  className="font-display font-bold text-text"
                  style={{ fontSize: '1.6vw' }}
                >
                  {content.organic.tag}
                </div>
                <div
                  className="font-body"
                  style={{ fontSize: '1vw', color: '#7C3AED' }}
                >
                  {content.organic.tagline}
                </div>
              </div>
            </div>

            {/* Itens */}
            <div className="flex flex-col gap-[1.8vh] flex-1 justify-center">
              <div className="flex items-start gap-[0.8vw]">
                <div
                  className="rounded-sm mt-[0.3vh] flex-shrink-0"
                  style={{ width: '0.4vw', height: '0.4vw', background: '#7C3AED', marginTop: '0.6vh' }}
                />
                <span className="font-body text-muted" style={{ fontSize: '1.45vw', lineHeight: 1.4 }}>
                  {content.organic.items[0]}
                </span>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div
                  className="rounded-sm flex-shrink-0"
                  style={{ width: '0.4vw', height: '0.4vw', background: '#7C3AED', marginTop: '0.6vh' }}
                />
                <span className="font-body text-muted" style={{ fontSize: '1.45vw', lineHeight: 1.4 }}>
                  {content.organic.items[1]}
                </span>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div
                  className="rounded-sm flex-shrink-0"
                  style={{ width: '0.4vw', height: '0.4vw', background: '#7C3AED', marginTop: '0.6vh' }}
                />
                <span className="font-body text-muted" style={{ fontSize: '1.45vw', lineHeight: 1.4 }}>
                  {content.organic.items[2]}
                </span>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div
                  className="rounded-sm flex-shrink-0"
                  style={{ width: '0.4vw', height: '0.4vw', background: '#7C3AED', marginTop: '0.6vh' }}
                />
                <span className="font-body text-muted" style={{ fontSize: '1.45vw', lineHeight: 1.4 }}>
                  {content.organic.items[3]}
                </span>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div
                  className="rounded-sm flex-shrink-0"
                  style={{ width: '0.4vw', height: '0.4vw', background: '#7C3AED', marginTop: '0.6vh' }}
                />
                <span className="font-body text-muted" style={{ fontSize: '1.45vw', lineHeight: 1.4 }}>
                  {content.organic.items[4]}
                </span>
              </div>
            </div>
          </div>

          {/* Pago */}
          <div
            className="flex-1 flex flex-col px-[2.5vw] py-[3vh] rounded-[0.8vw]"
            style={{
              background: 'rgba(6,182,212,0.07)',
              border: '1px solid rgba(6,182,212,0.3)',
            }}
          >
            {/* Ícone / tag */}
            <div className="flex items-center gap-[1vw] mb-[2.5vh]">
              <div
                className="rounded-[0.5vw] flex items-center justify-center font-display font-black text-white"
                style={{
                  width: '3vw',
                  height: '3vw',
                  background: '#06B6D4',
                  fontSize: '1.5vw',
                }}
              >
                {content.paid.icon}
              </div>
              <div>
                <div
                  className="font-display font-bold text-text"
                  style={{ fontSize: '1.6vw' }}
                >
                  {content.paid.tag}
                </div>
                <div
                  className="font-body"
                  style={{ fontSize: '1vw', color: '#06B6D4' }}
                >
                  {content.paid.tagline}
                </div>
              </div>
            </div>

            {/* Itens */}
            <div className="flex flex-col gap-[1.8vh] flex-1 justify-center">
              <div className="flex items-start gap-[0.8vw]">
                <div
                  className="rounded-sm flex-shrink-0"
                  style={{ width: '0.4vw', height: '0.4vw', background: '#06B6D4', marginTop: '0.6vh' }}
                />
                <span className="font-body text-muted" style={{ fontSize: '1.45vw', lineHeight: 1.4 }}>
                  {content.paid.items[0]}
                </span>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div
                  className="rounded-sm flex-shrink-0"
                  style={{ width: '0.4vw', height: '0.4vw', background: '#06B6D4', marginTop: '0.6vh' }}
                />
                <span className="font-body text-muted" style={{ fontSize: '1.45vw', lineHeight: 1.4 }}>
                  {content.paid.items[1]}
                </span>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div
                  className="rounded-sm flex-shrink-0"
                  style={{ width: '0.4vw', height: '0.4vw', background: '#06B6D4', marginTop: '0.6vh' }}
                />
                <span className="font-body text-muted" style={{ fontSize: '1.45vw', lineHeight: 1.4 }}>
                  {content.paid.items[2]}
                </span>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div
                  className="rounded-sm flex-shrink-0"
                  style={{ width: '0.4vw', height: '0.4vw', background: '#06B6D4', marginTop: '0.6vh' }}
                />
                <span className="font-body text-muted" style={{ fontSize: '1.45vw', lineHeight: 1.4 }}>
                  {content.paid.items[3]}
                </span>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div
                  className="rounded-sm flex-shrink-0"
                  style={{ width: '0.4vw', height: '0.4vw', background: '#06B6D4', marginTop: '0.6vh' }}
                />
                <span className="font-body text-muted" style={{ fontSize: '1.45vw', lineHeight: 1.4 }}>
                  {content.paid.items[4]}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Banner de conclusão */}
        <div
          className="mt-[2.5vh] px-[2.5vw] py-[2vh] rounded-[0.8vw] flex items-center justify-center"
          style={{
            background: 'linear-gradient(90deg, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.15) 100%)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <p
            className="font-display font-bold text-text text-center"
            style={{ fontSize: '1.5vw' }}
          >
            {content.conclusion}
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
