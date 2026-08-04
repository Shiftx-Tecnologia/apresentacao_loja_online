// Slide 4 — Mockup: catálogo funcionando na prática (WhatsApp)
// Simulação visual em CSS de uma conversa de WhatsApp com produto sendo compartilhado
const content = {
  label: 'Na Prática',
  headline: 'Um catálogo digital no bolso do cliente — enviado em segundos.',
  subtitle: 'Com uma página de produto ou PDF digital, qualquer atendente já consegue compartilhar o catálogo pelo WhatsApp.',
  slideCount: '4 de 10',
  // Dados do mockup do produto (placeholder)
  product: {
    name: 'Tênis Esportivo Pro',
    category: 'Moda Esportiva',
    price: 'R$ 299,90',
    sizes: 'Disponível: 37 ao 44',
    buyLabel: 'Comprar',
    contactName: 'Loja Exemplo',
    time1: '10:42',
    time2: '10:43',
    customerMsg: 'Oi! Vocês têm o modelo esportivo que vi nas redes?',
    businessReply: 'Olá! Sim! Segue o link do nosso catálogo digital:',
  },
};

export default function Slide04MockupWA() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex items-center"
      style={{ background: '#08090F' }}
    >
      {/* Gradiente fundo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 70% 50%, rgba(6,182,212,0.08) 0%, transparent 60%)',
        }}
      />

      {/* Layout: texto à esquerda, mockup à direita */}
      <div className="relative z-10 flex items-center h-full w-full px-[6vw]">
        {/* Texto */}
        <div className="w-[38vw] pr-[4vw]">
          <p
            className="font-body font-semibold tracking-widest uppercase mb-[2vh]"
            style={{ fontSize: '1vw', color: '#7C3AED' }}
          >
            {content.label}
          </p>
          <h2
            className="font-display font-black text-text leading-tight mb-[3vh]"
            style={{ fontSize: '2.8vw', textWrap: 'balance' }}
          >
            {content.headline}
          </h2>
          <p
            className="font-body text-muted leading-relaxed"
            style={{ fontSize: '1.5vw', lineHeight: 1.6 }}
          >
            {content.subtitle}
          </p>
        </div>

        {/* Mockup do celular */}
        <div className="flex-1 flex justify-center items-center">
          {/* Frame do celular */}
          <div
            className="relative flex flex-col overflow-hidden"
            style={{
              width: '26vw',
              height: '80vh',
              borderRadius: '2.5vw',
              border: '0.25vw solid rgba(255,255,255,0.12)',
              background: '#111B21',
              boxShadow: '0 2vw 6vw rgba(0,0,0,0.6), 0 0 0 0.1vw rgba(255,255,255,0.04)',
            }}
          >
            {/* Header WhatsApp */}
            <div
              className="flex items-center gap-[0.8vw] px-[1.2vw] py-[1.2vh]"
              style={{ background: '#202C33' }}
            >
              {/* Avatar */}
              <div
                className="rounded-full flex items-center justify-center font-display font-bold text-white"
                style={{
                  width: '2.2vw',
                  height: '2.2vw',
                  background: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
                  fontSize: '0.9vw',
                  flexShrink: 0,
                }}
              >
                LE
              </div>
              <div>
                <div
                  className="font-body font-semibold"
                  style={{ fontSize: '1vw', color: '#E9EDEF' }}
                >
                  {content.product.contactName}
                </div>
                <div
                  className="font-body"
                  style={{ fontSize: '0.75vw', color: '#8696A0' }}
                >
                  online
                </div>
              </div>
            </div>

            {/* Área do chat */}
            <div
              className="flex-1 flex flex-col gap-[1.2vh] px-[1.2vw] py-[2vh] overflow-hidden"
              style={{ background: '#0B141A' }}
            >
              {/* Mensagem do cliente */}
              <div className="flex justify-start">
                <div
                  className="px-[0.8vw] py-[0.8vh] rounded-[0.6vw] rounded-tl-none"
                  style={{
                    background: '#202C33',
                    maxWidth: '75%',
                  }}
                >
                  <p
                    className="font-body"
                    style={{ fontSize: '0.9vw', color: '#E9EDEF', lineHeight: 1.4 }}
                  >
                    {content.product.customerMsg}
                  </p>
                  <p
                    className="font-body mt-[0.3vh] text-right"
                    style={{ fontSize: '0.65vw', color: '#8696A0' }}
                  >
                    {content.product.time1}
                  </p>
                </div>
              </div>

              {/* Resposta da loja */}
              <div className="flex justify-end">
                <div
                  className="px-[0.8vw] py-[0.8vh] rounded-[0.6vw] rounded-tr-none"
                  style={{
                    background: '#005C4B',
                    maxWidth: '75%',
                  }}
                >
                  <p
                    className="font-body"
                    style={{ fontSize: '0.9vw', color: '#E9EDEF', lineHeight: 1.4 }}
                  >
                    {content.product.businessReply}
                  </p>
                  <p
                    className="font-body mt-[0.3vh] text-right"
                    style={{ fontSize: '0.65vw', color: 'rgba(134,150,160,0.8)' }}
                  >
                    {content.product.time2} ✓✓
                  </p>
                </div>
              </div>

              {/* Card do produto */}
              <div className="flex justify-end">
                <div
                  className="rounded-[0.8vw] overflow-hidden"
                  style={{
                    width: '75%',
                    background: '#1F2C34',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {/* Imagem do produto */}
                  <div
                    className="w-full flex items-center justify-center"
                    style={{
                      height: '13vh',
                      background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.3))',
                    }}
                  >
                    <img
                      src="https://picsum.photos/seed/shoes/200/150"
                      crossOrigin="anonymous"
                      alt="Produto"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {/* Info do produto */}
                  <div className="px-[0.8vw] py-[0.8vh]">
                    <p
                      className="font-body font-semibold"
                      style={{ fontSize: '0.9vw', color: '#E9EDEF' }}
                    >
                      {content.product.name}
                    </p>
                    <p
                      className="font-body"
                      style={{ fontSize: '0.75vw', color: '#8696A0' }}
                    >
                      {content.product.category}
                    </p>
                    <p
                      className="font-display font-bold mt-[0.5vh]"
                      style={{ fontSize: '1.1vw', color: '#06B6D4' }}
                    >
                      {content.product.price}
                    </p>
                    <p
                      className="font-body"
                      style={{ fontSize: '0.7vw', color: '#8696A0' }}
                    >
                      {content.product.sizes}
                    </p>
                    {/* Botão visual — decorativo, não interativo */}
                    <div
                      className="mt-[0.8vh] py-[0.5vh] text-center rounded-[0.4vw] font-body font-semibold"
                      style={{
                        fontSize: '0.8vw',
                        background: '#7C3AED',
                        color: '#fff',
                      }}
                    >
                      {content.product.buyLabel}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Barra de input inferior (decorativa) */}
            <div
              className="flex items-center gap-[0.6vw] px-[1vw] py-[1vh]"
              style={{ background: '#202C33' }}
            >
              <div
                className="flex-1 rounded-full"
                style={{
                  height: '2.5vh',
                  background: '#2A3942',
                }}
              />
              <div
                className="rounded-full flex items-center justify-center"
                style={{
                  width: '2vw',
                  height: '2vw',
                  background: '#00A884',
                  flexShrink: 0,
                }}
              >
                <svg width="50%" height="50%" viewBox="0 0 24 24" fill="white">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </div>
            </div>
          </div>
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
