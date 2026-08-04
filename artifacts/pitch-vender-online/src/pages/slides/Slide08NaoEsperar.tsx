// Slide 8 — O que NÃO esperar: expectativas realistas
const content = {
  label: 'O Que Não Esperar',
  headline: 'Sem ilusões — para não se frustrar no processo.',
  items: [
    'Resultado da noite pro dia — leva tempo para o mercado encontrar você',
    'Vendas explosivas sem consistência de conteúdo e atendimento',
    'Zero esforço de manutenção — presença digital exige atenção contínua',
    'Tráfego pago funcionando perfeitamente sem acompanhamento e ajustes',
  ],
  conclusion:
    'Presença digital é investimento contínuo — não um projeto que termina.',
  slideCount: '8 de 10',
};

export default function Slide08NaoEsperar() {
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
            'radial-gradient(ellipse at 0% 100%, rgba(249,115,22,0.07) 0%, transparent 55%)',
        }}
      />

      <div className="relative z-10 flex flex-col h-full px-[8vw] py-[5.5vh]">
        {/* Cabeçalho */}
        <div className="mb-[4vh]">
          <p
            className="font-body font-semibold tracking-widest uppercase mb-[1.2vh]"
            style={{ fontSize: '1vw', color: '#F97316' }}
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

        {/* Lista de X */}
        <div className="flex flex-col gap-[2.5vh] flex-1 justify-center">
          {/* Item 1 */}
          <div
            className="flex items-center gap-[1.5vw] px-[2vw] py-[2.2vh] rounded-[0.8vw]"
            style={{
              background: 'rgba(249,115,22,0.06)',
              border: '1px solid rgba(249,115,22,0.2)',
            }}
          >
            <div
              className="flex items-center justify-center rounded-full flex-shrink-0 font-display font-black"
              style={{
                width: '2.5vw',
                height: '2.5vw',
                background: 'rgba(249,115,22,0.15)',
                color: '#F97316',
                fontSize: '1.2vw',
              }}
            >
              ✗
            </div>
            <p className="font-body text-text" style={{ fontSize: '1.55vw', lineHeight: 1.4 }}>
              {content.items[0]}
            </p>
          </div>

          {/* Item 2 */}
          <div
            className="flex items-center gap-[1.5vw] px-[2vw] py-[2.2vh] rounded-[0.8vw]"
            style={{
              background: 'rgba(249,115,22,0.06)',
              border: '1px solid rgba(249,115,22,0.2)',
            }}
          >
            <div
              className="flex items-center justify-center rounded-full flex-shrink-0 font-display font-black"
              style={{
                width: '2.5vw',
                height: '2.5vw',
                background: 'rgba(249,115,22,0.15)',
                color: '#F97316',
                fontSize: '1.2vw',
              }}
            >
              ✗
            </div>
            <p className="font-body text-text" style={{ fontSize: '1.55vw', lineHeight: 1.4 }}>
              {content.items[1]}
            </p>
          </div>

          {/* Item 3 */}
          <div
            className="flex items-center gap-[1.5vw] px-[2vw] py-[2.2vh] rounded-[0.8vw]"
            style={{
              background: 'rgba(249,115,22,0.06)',
              border: '1px solid rgba(249,115,22,0.2)',
            }}
          >
            <div
              className="flex items-center justify-center rounded-full flex-shrink-0 font-display font-black"
              style={{
                width: '2.5vw',
                height: '2.5vw',
                background: 'rgba(249,115,22,0.15)',
                color: '#F97316',
                fontSize: '1.2vw',
              }}
            >
              ✗
            </div>
            <p className="font-body text-text" style={{ fontSize: '1.55vw', lineHeight: 1.4 }}>
              {content.items[2]}
            </p>
          </div>

          {/* Item 4 */}
          <div
            className="flex items-center gap-[1.5vw] px-[2vw] py-[2.2vh] rounded-[0.8vw]"
            style={{
              background: 'rgba(249,115,22,0.06)',
              border: '1px solid rgba(249,115,22,0.2)',
            }}
          >
            <div
              className="flex items-center justify-center rounded-full flex-shrink-0 font-display font-black"
              style={{
                width: '2.5vw',
                height: '2.5vw',
                background: 'rgba(249,115,22,0.15)',
                color: '#F97316',
                fontSize: '1.2vw',
              }}
            >
              ✗
            </div>
            <p className="font-body text-text" style={{ fontSize: '1.55vw', lineHeight: 1.4 }}>
              {content.items[3]}
            </p>
          </div>
        </div>

        {/* Conclusão em destaque */}
        <div
          className="mt-[3vh] px-[2.5vw] py-[2.2vh] rounded-[0.8vw]"
          style={{
            background: 'rgba(249,115,22,0.08)',
            border: '1px solid rgba(249,115,22,0.25)',
          }}
        >
          <p
            className="font-display font-bold text-center"
            style={{ fontSize: '1.6vw', color: '#F97316' }}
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
