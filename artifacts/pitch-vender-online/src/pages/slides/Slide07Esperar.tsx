// Slide 7 — O que esperar: resultados reais da presença digital
const content = {
  label: 'O Que Esperar',
  headline: 'Resultado consistente para quem mantém o investimento.',
  items: [
    'Crescimento gradual e consistente da visibilidade',
    'Mais clientes chegando pelo Google e pelas redes sociais',
    'Aumento de credibilidade e confiança na marca',
    'Dados reais sobre o que vende mais e o que o cliente pesquisa',
    'Resultado que se acumula com o tempo — como um ativo',
  ],
  note: 'Presença digital bem feita não é despesa — é investimento que rende cada vez mais.',
  slideCount: '7 de 10',
};

export default function Slide07Esperar() {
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
            'radial-gradient(ellipse at 100% 100%, rgba(34,197,94,0.07) 0%, transparent 55%)',
        }}
      />

      <div className="relative z-10 flex flex-col h-full px-[8vw] py-[5.5vh]">
        {/* Cabeçalho */}
        <div className="mb-[4vh]">
          <p
            className="font-body font-semibold tracking-widest uppercase mb-[1.2vh]"
            style={{ fontSize: '1vw', color: '#22C55E' }}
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

        {/* Lista de checkmarks */}
        <div className="flex flex-col gap-[2.2vh] flex-1 justify-center">
          {/* Item 1 */}
          <div
            className="flex items-center gap-[1.5vw] px-[2vw] py-[2vh] rounded-[0.8vw]"
            style={{
              background: 'rgba(34,197,94,0.06)',
              border: '1px solid rgba(34,197,94,0.2)',
            }}
          >
            <div
              className="flex items-center justify-center rounded-full flex-shrink-0 font-display font-black"
              style={{
                width: '2.5vw',
                height: '2.5vw',
                background: 'rgba(34,197,94,0.15)',
                color: '#22C55E',
                fontSize: '1.2vw',
              }}
            >
              ✓
            </div>
            <p className="font-body text-text" style={{ fontSize: '1.55vw', lineHeight: 1.4 }}>
              {content.items[0]}
            </p>
          </div>

          {/* Item 2 */}
          <div
            className="flex items-center gap-[1.5vw] px-[2vw] py-[2vh] rounded-[0.8vw]"
            style={{
              background: 'rgba(34,197,94,0.06)',
              border: '1px solid rgba(34,197,94,0.2)',
            }}
          >
            <div
              className="flex items-center justify-center rounded-full flex-shrink-0 font-display font-black"
              style={{
                width: '2.5vw',
                height: '2.5vw',
                background: 'rgba(34,197,94,0.15)',
                color: '#22C55E',
                fontSize: '1.2vw',
              }}
            >
              ✓
            </div>
            <p className="font-body text-text" style={{ fontSize: '1.55vw', lineHeight: 1.4 }}>
              {content.items[1]}
            </p>
          </div>

          {/* Item 3 */}
          <div
            className="flex items-center gap-[1.5vw] px-[2vw] py-[2vh] rounded-[0.8vw]"
            style={{
              background: 'rgba(34,197,94,0.06)',
              border: '1px solid rgba(34,197,94,0.2)',
            }}
          >
            <div
              className="flex items-center justify-center rounded-full flex-shrink-0 font-display font-black"
              style={{
                width: '2.5vw',
                height: '2.5vw',
                background: 'rgba(34,197,94,0.15)',
                color: '#22C55E',
                fontSize: '1.2vw',
              }}
            >
              ✓
            </div>
            <p className="font-body text-text" style={{ fontSize: '1.55vw', lineHeight: 1.4 }}>
              {content.items[2]}
            </p>
          </div>

          {/* Item 4 */}
          <div
            className="flex items-center gap-[1.5vw] px-[2vw] py-[2vh] rounded-[0.8vw]"
            style={{
              background: 'rgba(34,197,94,0.06)',
              border: '1px solid rgba(34,197,94,0.2)',
            }}
          >
            <div
              className="flex items-center justify-center rounded-full flex-shrink-0 font-display font-black"
              style={{
                width: '2.5vw',
                height: '2.5vw',
                background: 'rgba(34,197,94,0.15)',
                color: '#22C55E',
                fontSize: '1.2vw',
              }}
            >
              ✓
            </div>
            <p className="font-body text-text" style={{ fontSize: '1.55vw', lineHeight: 1.4 }}>
              {content.items[3]}
            </p>
          </div>

          {/* Item 5 */}
          <div
            className="flex items-center gap-[1.5vw] px-[2vw] py-[2vh] rounded-[0.8vw]"
            style={{
              background: 'rgba(34,197,94,0.06)',
              border: '1px solid rgba(34,197,94,0.2)',
            }}
          >
            <div
              className="flex items-center justify-center rounded-full flex-shrink-0 font-display font-black"
              style={{
                width: '2.5vw',
                height: '2.5vw',
                background: 'rgba(34,197,94,0.15)',
                color: '#22C55E',
                fontSize: '1.2vw',
              }}
            >
              ✓
            </div>
            <p className="font-body text-text" style={{ fontSize: '1.55vw', lineHeight: 1.4 }}>
              {content.items[4]}
            </p>
          </div>
        </div>

        {/* Nota */}
        <div
          className="mt-[2.5vh] pt-[2vh]"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          <p className="font-body" style={{ fontSize: '1.45vw', color: '#22C55E', lineHeight: 1.5 }}>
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
