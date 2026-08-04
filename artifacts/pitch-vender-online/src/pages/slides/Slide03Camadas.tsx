// Slide 3 — As 3 camadas: catálogo, site e e-commerce
// Visualização em escada ascendente — não é preciso começar pelo topo
const content = {
  label: 'As 3 Camadas',
  headline: 'Uma escada de evolução — não uma obrigação de subir tudo de uma vez.',
  cards: [
    {
      num: '01',
      title: 'Catálogo Digital',
      subtitle: 'O primeiro passo',
      description:
        'Vitrine simples — PDF, link ou página — para enviar pelo WhatsApp e redes sociais. Baixo custo, rápido de montar, resultado imediato.',
      accent: 'rgba(148,163,184,0.6)',
      border: 'rgba(148,163,184,0.2)',
      bg: 'rgba(148,163,184,0.05)',
    },
    {
      num: '02',
      title: 'Site Institucional',
      subtitle: 'Presença própria',
      description:
        'Endereço digital próprio. Aparece no Google, passa profissionalismo e reforça a marca para quem pesquisa antes de comprar.',
      accent: '#7C3AED',
      border: 'rgba(124,58,237,0.35)',
      bg: 'rgba(124,58,237,0.07)',
    },
    {
      num: '03',
      title: 'E-commerce Completo',
      subtitle: 'Venda 24 horas',
      description:
        'Carrinho, pagamento automático e gestão de pedidos. Escala sem depender de atendimento manual — o negócio vende enquanto você dorme.',
      accent: '#06B6D4',
      border: 'rgba(6,182,212,0.4)',
      bg: 'rgba(6,182,212,0.08)',
    },
  ],
  note: 'Comece pelo passo que faz sentido agora. Cada etapa já gera resultado.',
  slideCount: '3 de 10',
};

export default function Slide03Camadas() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col"
      style={{ background: '#08090F' }}
    >
      {/* Gradiente decorativo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 80% 100%, rgba(6,182,212,0.1) 0%, transparent 55%)',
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
            style={{ fontSize: '2.8vw', maxWidth: '65vw' }}
          >
            {content.headline}
          </h2>
        </div>

        {/* 3 cards em escada ascendente */}
        <div className="flex gap-[1.5vw] items-end flex-1">
          {/* Card 01 — menor (começo da escada) */}
          <div
            className="flex-1 flex flex-col justify-between px-[2vw] pt-[2.5vh] pb-[2.5vh] rounded-[0.8vw]"
            style={{
              height: '55%',
              background: content.cards[0].bg,
              border: `1px solid ${content.cards[0].border}`,
            }}
          >
            <div>
              <span
                className="font-display font-black"
                style={{ fontSize: '3vw', color: content.cards[0].accent, opacity: 0.7 }}
              >
                {content.cards[0].num}
              </span>
              <h3
                className="font-display font-bold text-text mt-[1vh]"
                style={{ fontSize: '1.6vw' }}
              >
                {content.cards[0].title}
              </h3>
              <p
                className="font-body font-medium mt-[0.5vh]"
                style={{ fontSize: '1.1vw', color: content.cards[0].accent }}
              >
                {content.cards[0].subtitle}
              </p>
            </div>
            <p
              className="font-body text-muted mt-[2vh]"
              style={{ fontSize: '1.3vw', lineHeight: 1.5 }}
            >
              {content.cards[0].description}
            </p>
          </div>

          {/* Card 02 — médio */}
          <div
            className="flex-1 flex flex-col justify-between px-[2vw] pt-[2.5vh] pb-[2.5vh] rounded-[0.8vw]"
            style={{
              height: '72%',
              background: content.cards[1].bg,
              border: `1px solid ${content.cards[1].border}`,
            }}
          >
            <div>
              <span
                className="font-display font-black"
                style={{ fontSize: '3vw', color: content.cards[1].accent }}
              >
                {content.cards[1].num}
              </span>
              <h3
                className="font-display font-bold text-text mt-[1vh]"
                style={{ fontSize: '1.6vw' }}
              >
                {content.cards[1].title}
              </h3>
              <p
                className="font-body font-medium mt-[0.5vh]"
                style={{ fontSize: '1.1vw', color: content.cards[1].accent }}
              >
                {content.cards[1].subtitle}
              </p>
            </div>
            <p
              className="font-body text-muted mt-[2vh]"
              style={{ fontSize: '1.3vw', lineHeight: 1.5 }}
            >
              {content.cards[1].description}
            </p>
          </div>

          {/* Card 03 — maior (topo da escada) */}
          <div
            className="flex-1 flex flex-col justify-between px-[2vw] pt-[2.5vh] pb-[2.5vh] rounded-[0.8vw]"
            style={{
              height: '88%',
              background: content.cards[2].bg,
              border: `1px solid ${content.cards[2].border}`,
            }}
          >
            <div>
              <span
                className="font-display font-black"
                style={{ fontSize: '3vw', color: content.cards[2].accent }}
              >
                {content.cards[2].num}
              </span>
              <h3
                className="font-display font-bold text-text mt-[1vh]"
                style={{ fontSize: '1.6vw' }}
              >
                {content.cards[2].title}
              </h3>
              <p
                className="font-body font-medium mt-[0.5vh]"
                style={{ fontSize: '1.1vw', color: content.cards[2].accent }}
              >
                {content.cards[2].subtitle}
              </p>
            </div>
            <p
              className="font-body text-muted mt-[2vh]"
              style={{ fontSize: '1.3vw', lineHeight: 1.5 }}
            >
              {content.cards[2].description}
            </p>
          </div>
        </div>

        {/* Nota inferior */}
        <div className="mt-[2.5vh]">
          <p
            className="font-body text-muted"
            style={{ fontSize: '1.4vw' }}
          >
            {content.note}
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
