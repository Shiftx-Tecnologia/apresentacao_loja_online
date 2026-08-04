// Slide 6 — Google Meu Negócio (Google Business Profile)
// Inclui mockup visual de card estilo Google Maps
const content = {
  label: 'Google Meu Negócio',
  headline: 'Gratuito. E essencial para quem compra perto de você.',
  points: [
    'Aparece no Google Maps e nas buscas "perto de mim"',
    'Mostre horários, fotos, endereço e avaliações de clientes',
    'Postagens periódicas aumentam a visibilidade no algoritmo',
    'Respostas a avaliações constroem credibilidade e confiança',
  ],
  slideCount: '6 de 10',
  // Dados do mockup (placeholder)
  mock: {
    name: 'Loja Exemplo — Moda e Calçados',
    category: 'Loja de roupas',
    status: 'Aberto agora',
    hours: 'Fecha às 20:00',
    address: 'Rua das Flores, 245 — Centro',
    rating: '4,8',
    reviews: '(127 avaliações)',
    distance: '0,3 km de você',
  },
};

export default function Slide06Google() {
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
            'radial-gradient(ellipse at 20% 50%, rgba(124,58,237,0.08) 0%, transparent 55%)',
        }}
      />

      <div className="relative z-10 flex items-center w-full h-full px-[6vw] gap-[5vw]">
        {/* Mockup Google Maps card — à esquerda */}
        <div
          className="flex flex-col overflow-hidden flex-shrink-0"
          style={{
            width: '30vw',
            borderRadius: '0.8vw',
            background: '#202124',
            boxShadow: '0 1.5vw 4vw rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* Barra de pesquisa */}
          <div
            className="flex items-center gap-[0.8vw] px-[1.2vw] py-[1.2vh]"
            style={{ background: '#303134', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
          >
            <svg width="1.2vw" height="1.2vw" viewBox="0 0 24 24" fill="#9AA0A6" style={{ flexShrink: 0 }}>
              <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
            <span className="font-body" style={{ fontSize: '0.9vw', color: '#9AA0A6' }}>
              {content.mock.name}
            </span>
          </div>

          {/* Fotos de capa (placeholders) */}
          <div className="flex gap-[0.15vw]" style={{ height: '14vh' }}>
            <img
              src="https://picsum.photos/seed/store1/300/200"
              crossOrigin="anonymous"
              alt="Foto 1"
              className="flex-1 object-cover"
            />
            <div className="flex flex-col gap-[0.15vw] w-[30%]">
              <img
                src="https://picsum.photos/seed/store2/150/100"
                crossOrigin="anonymous"
                alt="Foto 2"
                className="flex-1 object-cover"
                style={{ width: '100%' }}
              />
              <img
                src="https://picsum.photos/seed/store3/150/100"
                crossOrigin="anonymous"
                alt="Foto 3"
                className="flex-1 object-cover"
                style={{ width: '100%' }}
              />
            </div>
          </div>

          {/* Info do negócio */}
          <div className="px-[1.5vw] py-[1.8vh] flex flex-col gap-[1vh]">
            <h3
              className="font-display font-bold text-text"
              style={{ fontSize: '1.2vw' }}
            >
              {content.mock.name}
            </h3>

            {/* Estrelas */}
            <div className="flex items-center gap-[0.5vw]">
              <span
                className="font-display font-bold"
                style={{ fontSize: '1vw', color: '#FBBC04' }}
              >
                {content.mock.rating}
              </span>
              <div className="flex" style={{ gap: '0.1vw' }}>
                <span style={{ fontSize: '1vw', color: '#FBBC04' }}>★</span>
                <span style={{ fontSize: '1vw', color: '#FBBC04' }}>★</span>
                <span style={{ fontSize: '1vw', color: '#FBBC04' }}>★</span>
                <span style={{ fontSize: '1vw', color: '#FBBC04' }}>★</span>
                <span style={{ fontSize: '1vw', color: '#FBBC04' }}>★</span>
              </div>
              <span
                className="font-body"
                style={{ fontSize: '0.85vw', color: '#9AA0A6' }}
              >
                {content.mock.reviews}
              </span>
            </div>

            <div className="flex items-center gap-[0.5vw]">
              <span
                className="font-body"
                style={{ fontSize: '0.85vw', color: '#137333' }}
              >
                {content.mock.status}
              </span>
              <span className="font-body text-muted" style={{ fontSize: '0.85vw', opacity: 0.6 }}>
                {content.mock.hours}
              </span>
            </div>

            <div className="flex items-start gap-[0.4vw]">
              <svg width="0.9vw" height="0.9vw" viewBox="0 0 24 24" fill="#9AA0A6" style={{ flexShrink: 0, marginTop: '0.1vh' }}>
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <span className="font-body" style={{ fontSize: '0.85vw', color: '#9AA0A6', lineHeight: 1.4 }}>
                {content.mock.address}
              </span>
            </div>

            <div
              className="font-body"
              style={{ fontSize: '0.8vw', color: '#06B6D4' }}
            >
              {content.mock.distance}
            </div>
          </div>
        </div>

        {/* Texto explicativo — à direita */}
        <div className="flex-1">
          <p
            className="font-body font-semibold tracking-widest uppercase mb-[2vh]"
            style={{ fontSize: '1vw', color: '#7C3AED' }}
          >
            {content.label}
          </p>
          <h2
            className="font-display font-black text-text leading-tight mb-[4vh]"
            style={{ fontSize: '2.8vw', textWrap: 'balance' }}
          >
            {content.headline}
          </h2>

          <div className="flex flex-col gap-[2.5vh]">
            <div className="flex items-start gap-[1vw]">
              <div
                className="rounded-sm flex-shrink-0"
                style={{ width: '0.5vw', height: '0.5vw', background: '#06B6D4', marginTop: '0.8vh' }}
              />
              <p className="font-body text-muted" style={{ fontSize: '1.5vw', lineHeight: 1.5 }}>
                {content.points[0]}
              </p>
            </div>
            <div className="flex items-start gap-[1vw]">
              <div
                className="rounded-sm flex-shrink-0"
                style={{ width: '0.5vw', height: '0.5vw', background: '#06B6D4', marginTop: '0.8vh' }}
              />
              <p className="font-body text-muted" style={{ fontSize: '1.5vw', lineHeight: 1.5 }}>
                {content.points[1]}
              </p>
            </div>
            <div className="flex items-start gap-[1vw]">
              <div
                className="rounded-sm flex-shrink-0"
                style={{ width: '0.5vw', height: '0.5vw', background: '#06B6D4', marginTop: '0.8vh' }}
              />
              <p className="font-body text-muted" style={{ fontSize: '1.5vw', lineHeight: 1.5 }}>
                {content.points[2]}
              </p>
            </div>
            <div className="flex items-start gap-[1vw]">
              <div
                className="rounded-sm flex-shrink-0"
                style={{ width: '0.5vw', height: '0.5vw', background: '#06B6D4', marginTop: '0.8vh' }}
              />
              <p className="font-body text-muted" style={{ fontSize: '1.5vw', lineHeight: 1.5 }}>
                {content.points[3]}
              </p>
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
