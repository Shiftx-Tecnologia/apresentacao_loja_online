// Slide 1 — Capa / Abertura de impacto
// Edite o título, subtítulo e o nome do cliente no objeto abaixo
const content = {
  tag: 'Presença Digital Estratégica',
  headline: 'Saia da venda por indicação.',
  headlineLine2: 'Tenha seu produto exposto online, 24h.',
  subtitle:
    'Estudos mostram que a maioria dos consumidores pesquisa online antes de decidir uma compra — mesmo quando compram na loja física. Se o seu negócio não está no digital, você está invisível pra quem já decidiu comprar. Catálogo digital não é luxo, é estratégia de venda.',
  statValue: '+150%',
  statLabel: 'no faturamento do e-commerce brasileiro desde 2019',
  source: 'Fonte: ABComm — Evolução do e-commerce no Brasil (2019–2025), ecommercebrasil.com.br',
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

        {/* Estatística de impacto */}
        <div className="flex items-baseline gap-[1.2vw] mb-[3vh]">
          <span
            className="font-display font-black leading-none"
            style={{
              fontSize: '4.2vw',
              background: 'linear-gradient(90deg, #A78BFA, #22D3EE)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {content.statValue}
          </span>
          <span
            className="font-body text-muted leading-snug"
            style={{ fontSize: '1.15vw', maxWidth: '18vw' }}
          >
            {content.statLabel}
          </span>
        </div>

        {/* Subtítulo */}
        <p
          className="font-body text-muted leading-relaxed mb-[5vh]"
          style={{ fontSize: '1.3vw', maxWidth: '48vw' }}
        >
          {content.subtitle}
        </p>

      </div>

      {/* Fonte do dado estatístico */}
      <div
        className="absolute bottom-[3vh] left-[8vw] font-body"
        style={{ fontSize: '0.8vw', color: 'rgba(255,255,255,0.4)' }}
      >
        {content.source}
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
