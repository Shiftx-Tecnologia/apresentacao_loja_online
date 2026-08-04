// Slide 10 — Chamada final
// Edite clientName para o nome do cliente antes de apresentar
const content = {
  label: 'Próximos Passos',
  headline: 'Vamos colocar sua marca no lugar onde seu cliente já está procurando.',
  subtitle: 'Solução personalizada para',
  clientName: '{{NOME_DO_CLIENTE}}',
  ctaPrimary: 'Quero começar',
  ctaWhatsApp: 'Falar no WhatsApp',
  whatsappNumber: 'https://wa.me/5511999999999',
  footer: 'Presença digital que converte — do catálogo ao e-commerce.',
  slideCount: '10 de 10',
};

export default function Slide10Cta() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{ background: '#08090F' }}
    >
      {/* Brilho central */}
      <div
        className="absolute"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70vw',
          height: '70vh',
          background:
            'radial-gradient(ellipse at center, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.08) 40%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Linhas decorativas de canto */}
      <div
        className="absolute top-0 left-0"
        style={{
          width: '15vw',
          height: '15vh',
          borderTop: '1px solid rgba(124,58,237,0.3)',
          borderLeft: '1px solid rgba(124,58,237,0.3)',
        }}
      />
      <div
        className="absolute bottom-0 right-0"
        style={{
          width: '15vw',
          height: '15vh',
          borderBottom: '1px solid rgba(6,182,212,0.3)',
          borderRight: '1px solid rgba(6,182,212,0.3)',
        }}
      />

      {/* Conteúdo central */}
      <div className="relative z-10 flex flex-col items-center text-center px-[12vw]">
        {/* Tag */}
        <p
          className="font-body font-semibold tracking-widest uppercase mb-[3vh]"
          style={{ fontSize: '1vw', color: '#7C3AED' }}
        >
          {content.label}
        </p>

        {/* Headline principal */}
        <h2
          className="font-display font-black text-text leading-tight mb-[3vh]"
          style={{ fontSize: '4vw', textWrap: 'balance' }}
        >
          {content.headline}
        </h2>

        {/* Subtítulo com nome do cliente */}
        <div className="flex items-center gap-[1vw] mb-[6vh]">
          <div
            style={{
              height: '1px',
              width: '4vw',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2))',
            }}
          />
          <p
            className="font-body text-muted"
            style={{ fontSize: '1.4vw' }}
          >
            {content.subtitle}{' '}
            <span className="font-display font-bold text-text">{content.clientName}</span>
          </p>
          <div
            style={{
              height: '1px',
              width: '4vw',
              background: 'linear-gradient(90deg, rgba(255,255,255,0.2), transparent)',
            }}
          />
        </div>

        {/* CTAs como links âncora */}
        <div className="flex items-center gap-[2vw]">
          <a
            href="#"
            className="font-display font-bold text-text text-center"
            style={{
              fontSize: '1.3vw',
              padding: '1.5vh 3vw',
              borderRadius: '0.5vw',
              background: 'linear-gradient(90deg, #7C3AED, #06B6D4)',
              textDecoration: 'none',
              display: 'block',
              boxShadow: '0 0.5vw 2vw rgba(124,58,237,0.35)',
            }}
          >
            {content.ctaPrimary}
          </a>

          <a
            href={content.whatsappNumber}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display font-bold text-center"
            style={{
              fontSize: '1.3vw',
              padding: '1.5vh 3vw',
              borderRadius: '0.5vw',
              border: '1px solid rgba(37,211,102,0.4)',
              background: 'rgba(37,211,102,0.08)',
              color: '#25D366',
              textDecoration: 'none',
              display: 'block',
            }}
          >
            {content.ctaWhatsApp}
          </a>
        </div>

        {/* Rodapé */}
        <p
          className="font-body text-muted mt-[6vh]"
          style={{ fontSize: '1.15vw', opacity: 0.6 }}
        >
          {content.footer}
        </p>
      </div>

      {/* Numeração */}
      <div
        className="absolute bottom-[3vh] right-[4vw] font-body text-muted"
        style={{ fontSize: '1.1vw' }}
      >
        {content.slideCount}
      </div>
    </div>
  );
}
