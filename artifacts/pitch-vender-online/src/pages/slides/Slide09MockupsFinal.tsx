// Slide 9 — Mockups finais lado a lado: WhatsApp + página de produto
const content = {
  label: 'Veja na Prática',
  headline: 'Do catálogo no WhatsApp à loja online completa.',
  whatsappLabel: 'Catálogo pelo WhatsApp',
  ecommerceLabel: 'Página de produto no site',
  slideCount: '9 de 10',
  product: {
    name: 'Tênis Esportivo Pro',
    price: 'R$ 299,90',
    tag: 'Mais vendido',
    sizes: '37  38  39  40  41  42  43  44',
    desc: 'Solado em borracha antiderrapante, palmilha anatômica e cabedal em mesh respirável.',
    buyLabel: 'Comprar agora',
  },
};

export default function Slide09MockupsFinal() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col"
      style={{ background: '#08090F' }}
    >
      {/* Gradientes decorativos */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 30% 50%, rgba(124,58,237,0.07) 0%, transparent 45%), radial-gradient(ellipse at 70% 50%, rgba(6,182,212,0.06) 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 flex flex-col h-full px-[6vw] py-[4vh]">
        {/* Cabeçalho */}
        <div className="mb-[2.5vh]">
          <p
            className="font-body font-semibold tracking-widest uppercase mb-[1vh]"
            style={{ fontSize: '1vw', color: '#7C3AED' }}
          >
            {content.label}
          </p>
          <h2
            className="font-display font-black text-text leading-tight"
            style={{ fontSize: '2.8vw' }}
          >
            {content.headline}
          </h2>
        </div>

        {/* Dois mockups lado a lado */}
        <div className="flex gap-[3vw] flex-1">
          {/* Mockup WhatsApp */}
          <div className="flex-1 flex flex-col">
            <p
              className="font-body font-semibold text-center mb-[1.5vh]"
              style={{ fontSize: '1.2vw', color: '#7C3AED' }}
            >
              {content.whatsappLabel}
            </p>
            <div
              className="flex-1 relative overflow-hidden"
              style={{
                borderRadius: '1.5vw',
                border: '0.2vw solid rgba(255,255,255,0.1)',
                background: '#111B21',
              }}
            >
              {/* Header WhatsApp */}
              <div
                className="flex items-center gap-[0.6vw] px-[1vw] py-[1vh]"
                style={{ background: '#202C33' }}
              >
                <div
                  className="rounded-full flex items-center justify-center font-display font-bold text-white"
                  style={{
                    width: '1.8vw',
                    height: '1.8vw',
                    background: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
                    fontSize: '0.7vw',
                    flexShrink: 0,
                  }}
                >
                  LE
                </div>
                <div>
                  <div className="font-body font-semibold" style={{ fontSize: '0.85vw', color: '#E9EDEF' }}>
                    Loja Exemplo
                  </div>
                  <div className="font-body" style={{ fontSize: '0.65vw', color: '#8696A0' }}>online</div>
                </div>
              </div>

              {/* Chat */}
              <div
                className="flex flex-col gap-[1vh] px-[1vw] py-[1.5vh] h-full overflow-hidden"
                style={{ background: '#0B141A', maxHeight: 'calc(100% - 6vh)' }}
              >
                {/* Mensagem do cliente */}
                <div className="flex justify-start">
                  <div
                    className="px-[0.7vw] py-[0.6vh] rounded-[0.5vw] rounded-tl-none"
                    style={{ background: '#202C33', maxWidth: '70%' }}
                  >
                    <p className="font-body" style={{ fontSize: '0.8vw', color: '#E9EDEF', lineHeight: 1.4 }}>
                      Tem aquele modelo esportivo?
                    </p>
                    <p className="font-body text-right" style={{ fontSize: '0.6vw', color: '#8696A0', marginTop: '0.2vh' }}>10:42</p>
                  </div>
                </div>

                {/* Card do produto */}
                <div className="flex justify-end">
                  <div
                    className="rounded-[0.6vw] overflow-hidden"
                    style={{ width: '70%', background: '#1F2C34', border: '1px solid rgba(255,255,255,0.07)' }}
                  >
                    <div style={{ height: '10vh' }}>
                      <img
                        src="https://picsum.photos/seed/sneaker/300/200"
                        crossOrigin="anonymous"
                        alt="Produto"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-[0.7vw] py-[0.6vh]">
                      <p className="font-body font-semibold" style={{ fontSize: '0.8vw', color: '#E9EDEF' }}>
                        {content.product.name}
                      </p>
                      <p className="font-display font-bold" style={{ fontSize: '0.9vw', color: '#06B6D4', marginTop: '0.2vh' }}>
                        {content.product.price}
                      </p>
                      <div
                        className="mt-[0.5vh] py-[0.4vh] text-center rounded font-body font-semibold"
                        style={{ fontSize: '0.7vw', background: '#7C3AED', color: '#fff' }}
                      >
                        Comprar
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Divisor */}
          <div className="flex flex-col items-center justify-center gap-[1vh]">
            <div style={{ width: '1px', flex: 1, background: 'rgba(255,255,255,0.06)' }} />
            <div
              className="font-display font-black"
              style={{ fontSize: '1.2vw', color: '#7C3AED', padding: '0.5vh 0' }}
            >
              →
            </div>
            <div style={{ width: '1px', flex: 1, background: 'rgba(255,255,255,0.06)' }} />
          </div>

          {/* Mockup E-commerce */}
          <div className="flex-1 flex flex-col">
            <p
              className="font-body font-semibold text-center mb-[1.5vh]"
              style={{ fontSize: '1.2vw', color: '#06B6D4' }}
            >
              {content.ecommerceLabel}
            </p>
            <div
              className="flex-1 overflow-hidden flex flex-col"
              style={{
                borderRadius: '1vw',
                border: '0.2vw solid rgba(255,255,255,0.1)',
                background: '#0F172A',
              }}
            >
              {/* Barra de navegação */}
              <div
                className="flex items-center gap-[1vw] px-[1.5vw] py-[1vh]"
                style={{ background: '#1E293B', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#EF4444' }} />
                <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#F59E0B' }} />
                <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#22C55E' }} />
                <div
                  className="flex-1 rounded-sm"
                  style={{ height: '1.5vh', background: '#334155', marginLeft: '0.5vw', borderRadius: '0.3vw' }}
                />
              </div>

              {/* Conteúdo da loja */}
              <div className="flex flex-1 overflow-hidden">
                {/* Imagem */}
                <div style={{ width: '45%' }}>
                  <img
                    src="https://picsum.photos/seed/shoe2/300/400"
                    crossOrigin="anonymous"
                    alt="Produto"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div
                  className="flex-1 flex flex-col px-[1.2vw] py-[1.5vh] gap-[1vh]"
                  style={{ overflow: 'hidden' }}
                >
                  <div
                    className="inline-block px-[0.5vw] py-[0.2vh] rounded"
                    style={{
                      fontSize: '0.7vw',
                      background: 'rgba(6,182,212,0.15)',
                      color: '#06B6D4',
                      fontFamily: 'DM Sans, sans-serif',
                      fontWeight: 600,
                    }}
                  >
                    {content.product.tag}
                  </div>

                  <p
                    className="font-display font-bold text-text"
                    style={{ fontSize: '1.1vw', lineHeight: 1.3 }}
                  >
                    {content.product.name}
                  </p>

                  <p
                    className="font-display font-black"
                    style={{ fontSize: '1.6vw', color: '#06B6D4' }}
                  >
                    {content.product.price}
                  </p>

                  <p className="font-body text-muted" style={{ fontSize: '0.8vw', lineHeight: 1.5 }}>
                    {content.product.desc}
                  </p>

                  <div>
                    <p className="font-body" style={{ fontSize: '0.75vw', color: '#94A3B8', marginBottom: '0.5vh' }}>Tamanho:</p>
                    <p className="font-display font-semibold text-muted" style={{ fontSize: '0.75vw', letterSpacing: '0.1em' }}>
                      {content.product.sizes}
                    </p>
                  </div>

                  {/* Botão visual (decorativo como âncora) */}
                  <div
                    className="py-[1.2vh] text-center rounded-[0.4vw] font-display font-bold"
                    style={{
                      fontSize: '0.9vw',
                      background: 'linear-gradient(90deg, #7C3AED, #06B6D4)',
                      color: '#fff',
                      marginTop: 'auto',
                    }}
                  >
                    {content.product.buyLabel}
                  </div>
                </div>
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
