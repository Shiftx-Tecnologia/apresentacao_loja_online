// Slide 1 — Capa / Abertura de impacto
// Edite o título, subtítulo e o nome do cliente no objeto abaixo
const content = {
  tag: 'Presença Digital Estratégica',
  headline: 'Seu produto merece ser visto —',
  headlineLine2: 'não só nas prateleiras.',
  subtitle: 'O seu cliente pesquisa online antes de comprar, em qualquer lugar, a qualquer momento.',
  preparedFor: 'Preparado para',
  clientName: '{{NOME_DO_CLIENTE}}',
  slideCount: '1 de 10',
};

const base = import.meta.env.BASE_URL;

export default function Slide01Capa() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col justify-center"
      style={{ background: '#08090F' }}
    >
      {/* Imagem de fundo com overlay */}
      <img
        src={`${base}hero.jpg`}
        crossOrigin="anonymous"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.25 }}
      />

      {/* Gradiente sobre a imagem */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(125deg, rgba(124,58,237,0.35) 0%, rgba(8,9,15,0.75) 45%, rgba(8,9,15,0.95) 100%)',
        }}
      />

      {/* Brilho decorativo direita */}
      <div
        className="absolute right-0 top-0 h-full"
        style={{
          width: '40vw',
          background:
            'radial-gradient(ellipse at 80% 40%, rgba(6,182,212,0.12) 0%, transparent 65%)',
        }}
      />

      {/* Conteúdo principal */}
      <div className="relative z-10 px-[8vw]">
        {/* Tag de categoria */}
        <div
          className="inline-flex items-center gap-[0.6vw] mb-[3vh] px-[1.2vw] py-[0.6vh] rounded-full"
          style={{
            border: '1px solid rgba(124,58,237,0.45)',
            background: 'rgba(124,58,237,0.12)',
          }}
        >
          <div
            className="rounded-full"
            style={{ width: '0.45vw', height: '0.45vw', background: '#7C3AED' }}
          />
          <span
            className="font-body font-semibold tracking-widest uppercase"
            style={{ fontSize: '1vw', color: '#7C3AED' }}
          >
            {content.tag}
          </span>
        </div>

        {/* Título principal */}
        <h1
          className="font-display font-black leading-tight tracking-tight text-text"
          style={{ fontSize: '5.2vw', maxWidth: '58vw', textWrap: 'balance' }}
        >
          {content.headline}
          <br />
          {content.headlineLine2}
        </h1>

        {/* Linha divisória colorida */}
        <div
          className="my-[3vh]"
          style={{
            height: '2px',
            width: '8vw',
            background: 'linear-gradient(90deg, #7C3AED, #06B6D4)',
            borderRadius: '2px',
          }}
        />

        {/* Subtítulo */}
        <p
          className="font-body text-muted leading-relaxed mb-[5vh]"
          style={{ fontSize: '1.65vw', maxWidth: '42vw' }}
        >
          {content.subtitle}
        </p>

        {/* Nome do cliente */}
        <div className="flex items-center gap-[1.2vw]">
          <span className="font-body text-muted" style={{ fontSize: '1.3vw' }}>
            {content.preparedFor}
          </span>
          <span
            className="font-display font-bold text-text"
            style={{ fontSize: '1.3vw' }}
          >
            {content.clientName}
          </span>
        </div>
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
