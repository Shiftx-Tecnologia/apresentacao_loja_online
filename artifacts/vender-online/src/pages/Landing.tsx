import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, animate } from 'framer-motion';
import { MessageCircle, Check, X, ArrowRight, ExternalLink, MapPin, Star, Clock, Globe, ArrowUpRight, CheckCircle2 } from 'lucide-react';

// ==========================================
// CONFIGURAÇÃO DE CONTEÚDO
// O consultor pode alterar os textos aqui
// ==========================================
const content = {
  clientName: "Sua Empresa", // {{NOME_DO_CLIENTE}}
  consultantName: "Consultoria Digital",
  whatsappNumber: "5511999999999", // Apenas números
  
  hero: {
    headline: "Seu produto merece ser visto — não só nas prateleiras.",
    subheadline: "O seu cliente pesquisa online antes de comprar, em qualquer lugar, a qualquer momento. Se ele não encontrar você, vai encontrar seu concorrente.",
    cta: "Ver como isso funciona"
  },
  
  problem: {
    title: "Por que estar online importa?",
    conclusion: "Quem não está online não existe para uma fatia enorme de compradores. O concorrente que está a um clique de distância aparece primeiro na hora da decisão.",
    stats: [
      { value: 73, suffix: "%", text: "dos consumidores pesquisam online antes de comprar" }, // ATUALIZAR COM DADO REAL
      { value: 62, suffix: "%", text: "das decisões de compra começam na tela do celular" }, // ATUALIZAR COM DADO REAL
      { prefix: "R$", value: 185, suffix: " bi", text: "movimentados no e-commerce no último ano" }, // ATUALIZAR COM DADO REAL
      { value: 91, suffix: "%", text: "dos clientes confiam mais em empresas com presença digital" } // ATUALIZAR COM DADO REAL
    ]
  },
  
  staircase: {
    title: "As 3 camadas da presença digital",
    steps: [
      {
        level: "01",
        title: "Catálogo Digital",
        description: "Vitrine simples em PDF ou link para enviar no WhatsApp e redes sociais. Baixo custo, rápido de montar. O primeiro passo essencial."
      },
      {
        level: "02",
        title: "Site Institucional",
        description: "Sua base na internet. Aparece no Google, reforça a marca, passa profissionalismo e transmite confiança para quem pesquisa."
      },
      {
        level: "03",
        title: "E-commerce Completo",
        description: "Venda 24h por dia. Carrinho, pagamento automático, escala real de vendas sem depender de atendimento manual a cada pedido."
      }
    ]
  },
  
  traffic: {
    title: "Como atrair clientes: O Motor de Vendas",
    organic: {
      title: "Tráfego Orgânico",
      description: "SEO, conteúdo, redes sociais, Google Meu Negócio. O resultado é mais lento, mas constrói uma base de longo prazo que não some quando a verba acaba."
    },
    paid: {
      title: "Tráfego Pago",
      description: "Anúncios (Meta Ads, Google Ads). Resultado rápido e escalável. Ótimo para lançar produtos ou acelerar vendas, mas para quando o investimento cessa."
    },
    conclusion: "Não é escolher um ou outro. A estratégia vencedora é: orgânico para construir fundações + pago para acelerar resultados."
  },
  
  instagram: {
    badge: "Passo a Passo",
    title: "Instagram: a vitrine visual do seu negócio",
    description: "Com mais de 2 bilhões de usuários ativos, o Instagram é onde o seu cliente descobre produtos novos — mesmo sem estar procurando. Uma conta bem configurada vende enquanto você dorme.",
    steps: [
      { num: "01", title: "Perfil Comercial", desc: "Troque para conta comercial (gratuito). Adicione nome do negócio, categoria, contato e o link do seu catálogo ou site na bio." },
      { num: "02", title: "Feed com Identidade", desc: "Fotos e vídeos dos produtos com boa iluminação e fundo limpo. Não precisa ser perfeito — precisa ser consistente. Poste de 3 a 5x por semana." },
      { num: "03", title: "Stories todo dia", desc: "Stories criam urgência e intimidade. Use para mostrar bastidores, promoções rápidas e perguntas ('Qual cor você prefere?'). Cria relacionamento." },
      { num: "04", title: "Reels para alcance", desc: "Reels são o maior motor de descoberta do Instagram. Um vídeo curto mostrando o produto em uso pode chegar a milhares de pessoas sem gastar um centavo." },
    ],
    tip: "Dica de ouro: responda TODOS os comentários e DMs nos primeiros 30 minutos. O algoritmo recompensa contas que geram conversa."
  },

  tiktok: {
    badge: "Canal em Expansão",
    title: "TikTok: onde produtos viralizam do nada",
    description: "O TikTok tem o algoritmo mais democrático das redes sociais. Uma conta nova com zero seguidores pode ter um vídeo assistido por 100.000 pessoas na primeira semana — sem pagar nada.",
    reasons: [
      { icon: "🎯", title: "Alcance orgânico real", desc: "O 'Para Você' do TikTok entrega seus vídeos para pessoas que nunca ouviram falar de você, baseado no comportamento delas, não nos seus seguidores." },
      { icon: "🛍️", title: "TikTok Shop", desc: "Você consegue linkar produtos diretamente no vídeo. O usuário vê, clica, compra sem sair do app. E-commerce embutido na rede social." },
      { icon: "⚡", title: "Impulso de compra", desc: "Vídeos curtos criam desejo instantâneo. 'Precisei disso sem saber que precisava.' É o formato perfeito para produtos visuais e novidades." },
      { icon: "📈", title: "Concorrência ainda baixa", desc: "Muitos negócios locais ainda não estão no TikTok. Quem chega antes constrói autoridade antes da concorrência acordar." },
    ],
    ideas: ["Mostre o produto sendo feito ou embalado", "Antes e depois (uma necessidade sendo resolvida)", "Unboxing do seu próprio produto", "Responda uma dúvida frequente dos clientes", "Bastidores do dia a dia do negócio"],
    tip: "Não precisa dançar. Não precisa de filtro. Precisa de boa iluminação, som claro e um produto que resolva um problema real."
  },

  gmb: {
    title: "Google Meu Negócio: A Vitrine Local (e gratuita)",
    description: "É aqui que você aparece no Google Maps e nas pesquisas de 'perto de mim'. Manter atualizado com fotos, horários e responder avaliações constrói autoridade instantânea e influência direta no algoritmo do Google."
  },
  
  expectations: {
    title: "O que esperar × O que não esperar",
    conclusion: "Presença digital é investimento contínuo — não um projeto com data para terminar.",
    good: [
      "Crescimento gradual e consistente",
      "Aumento real de visibilidade e credibilidade",
      "Mais clientes perguntando preço e chegando pelo Google",
      "Dados valiosos sobre o que vende mais",
      "Resultado que se acumula com o tempo e esforço"
    ],
    bad: [
      "Resultado milionário da noite para o dia",
      "Vendas explosivas sem consistência de comunicação",
      "Zero esforço de manutenção do seu lado",
      "Tráfego pago funcionando sem acompanhamento"
    ]
  },
  
  mockups: {
    title: "A diferença de uma presença polida",
    subtitle: "O cliente julga o seu negócio pela qualidade da sua vitrine."
  },
  
  cta: {
    title: "Vamos colocar sua marca no lugar onde seu cliente já está procurando.",
    subtitle: "Solução estratégica e personalizada para ",
    primaryBtn: "Quero começar",
    secondaryBtn: "Falar no WhatsApp"
  }
};

// ==========================================
// COMPONENTES AUXILIARES E ANIMAÇÕES
// ==========================================

const AnimatedNumber = ({ value, prefix = "", suffix = "" }: { value: number, prefix?: string, suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  useEffect(() => {
    if (isInView && ref.current) {
      const controls = animate(0, value, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate: (v) => {
          if (ref.current) {
            ref.current.textContent = `${prefix}${Math.round(v)}${suffix}`;
          }
        }
      });
      return () => controls.stop();
    }
  }, [isInView, value, prefix, suffix]);

  return <span ref={ref} className="font-display font-bold text-5xl md:text-6xl text-gradient-accent tracking-tight">{prefix}0{suffix}</span>;
};

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

// ==========================================
// MOCKUPS VISUAIS
// ==========================================

const WhatsAppMockup = () => (
  <div className="relative w-full max-w-[280px] mx-auto bg-[#0a0a0f] border-4 border-gray-800 rounded-[2.5rem] overflow-hidden shadow-2xl glow-effect aspect-[9/19] flex flex-col">
    {/* Status bar */}
    <div className="h-6 bg-[#075E54] w-full flex items-center justify-between px-4">
      <div className="w-12 h-3 bg-black rounded-full mx-auto absolute left-1/2 -translate-x-1/2 top-1"></div>
    </div>
    {/* Header */}
    <div className="bg-[#075E54] px-4 pb-3 pt-2 flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden shrink-0">
        <span className="text-gray-600 text-xs font-bold">CLI</span>
      </div>
      <div>
        <div className="text-white font-medium text-sm">Cliente VIP</div>
        <div className="text-white/70 text-[10px]">online</div>
      </div>
    </div>
    {/* Chat Body */}
    <div className="flex-1 bg-[#efe6dd] p-4 flex flex-col gap-3 relative z-10" style={{ backgroundImage: "url('https://i.ibb.co/6Pz6w4P/wa-bg.png')", backgroundSize: 'cover', backgroundBlendMode: 'multiply' }}>
      
      {/* Received Message */}
      <div className="self-start max-w-[85%] bg-white rounded-lg rounded-tl-none p-2 shadow-sm relative">
        <p className="text-[13px] text-gray-800 leading-snug">Olá! Tem aquele produto novo que vi na vitrine?</p>
        <span className="text-[9px] text-gray-400 block text-right mt-1">10:42</span>
      </div>
      
      {/* Sent Message with Catalog */}
      <div className="self-end max-w-[85%] bg-[#dcf8c6] rounded-lg rounded-tr-none p-1 shadow-sm relative">
        <div className="bg-white rounded p-1 mb-1 border border-[#dcf8c6]">
          <div className="w-full aspect-square bg-gradient-to-br from-purple-100 to-cyan-100 rounded-sm mb-2 relative overflow-hidden flex items-center justify-center">
             <div className="w-12 h-12 rounded-full border-2 border-white/50 bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Globe className="w-5 h-5 text-purple-500" />
             </div>
          </div>
          <p className="text-xs font-bold text-gray-900 px-1">Tênis Esportivo Pro</p>
          <p className="text-[10px] text-gray-500 px-1 mb-1">Cores variadas, tam 38-44</p>
          <p className="text-[13px] font-bold text-gray-900 px-1">R$ 299,90</p>
        </div>
        <div className="px-2 pb-1 flex justify-between items-end">
          <p className="text-[13px] text-gray-800 leading-snug">Temos sim! Confere no nosso catálogo digital, você já consegue pedir por lá e separar a numeração.</p>
          <span className="text-[9px] text-gray-500 flex items-center gap-1 ml-2">
            10:45 <span className="text-blue-500">✓✓</span>
          </span>
        </div>
      </div>
      
      {/* Received Message */}
      <div className="self-start max-w-[85%] bg-white rounded-lg rounded-tl-none p-2 shadow-sm relative mt-1">
        <p className="text-[13px] text-gray-800 leading-snug">Perfeito! Já escolhi, super fácil.</p>
        <span className="text-[9px] text-gray-400 block text-right mt-1">10:48</span>
      </div>
    </div>
    
    {/* Input Area */}
    <div className="bg-[#f0f0f0] p-2 flex items-center gap-2">
      <div className="flex-1 bg-white rounded-full h-9 flex items-center px-4">
        <span className="text-gray-400 text-[13px]">Mensagem</span>
      </div>
      <div className="w-9 h-9 rounded-full bg-[#00897b] flex items-center justify-center shrink-0">
        <div className="w-3 h-3 bg-white rounded-sm"></div>
      </div>
    </div>
  </div>
);

const MapsMockup = () => (
  <div className="w-full max-w-[340px] mx-auto bg-white rounded-xl overflow-hidden shadow-xl border border-gray-200 text-gray-900 font-sans">
    <div className="h-24 bg-gradient-to-r from-gray-200 to-gray-300 relative">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded font-medium">Ver todas fotos</div>
    </div>
    <div className="p-4">
      <h3 className="font-display font-bold text-xl leading-tight">{content.clientName || 'Sua Empresa'}</h3>
      
      <div className="flex items-center gap-1 mt-1 mb-2">
        <span className="font-bold text-sm">4.9</span>
        <div className="flex text-yellow-400">
          <Star className="w-3 h-3 fill-current" />
          <Star className="w-3 h-3 fill-current" />
          <Star className="w-3 h-3 fill-current" />
          <Star className="w-3 h-3 fill-current" />
          <Star className="w-3 h-3 fill-current" />
        </div>
        <span className="text-gray-500 text-xs underline">(128)</span>
      </div>
      
      <p className="text-xs text-gray-600 mb-3">Loja especializada · Serviços locais</p>
      
      <div className="flex gap-2 mb-4">
        <button className="flex-1 bg-[#1a73e8] text-white rounded-full py-1.5 text-xs font-medium flex items-center justify-center gap-1">
          <ArrowRight className="w-3 h-3" /> Rotas
        </button>
        <button className="flex-1 bg-white border border-gray-300 text-[#1a73e8] rounded-full py-1.5 text-xs font-medium flex items-center justify-center gap-1">
          <CheckCircle2 className="w-3 h-3" /> Salvar
        </button>
      </div>
      
      <div className="space-y-3 pt-3 border-t border-gray-100">
        <div className="flex gap-3 items-start">
          <MapPin className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
          <span className="text-xs text-gray-700">Rua Principal, 123 - Centro Comercial, Cidade - Estado, 00000-000</span>
        </div>
        <div className="flex gap-3 items-start">
          <Clock className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="text-green-600 font-medium">Aberto agora</span>
            <span className="text-gray-700"> · Fecha às 18:00</span>
          </div>
        </div>
        <div className="flex gap-3 items-start">
          <Globe className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
          <span className="text-xs text-[#1a73e8]">www.seusite.com.br</span>
        </div>
      </div>
    </div>
  </div>
);

const EcommerceMockup = () => (
  <div className="w-full max-w-[280px] mx-auto bg-white rounded-lg overflow-hidden shadow-2xl flex flex-col font-sans h-full min-h-[480px]">
    <div className="h-10 border-b border-gray-100 flex items-center px-4 justify-between bg-gray-50">
      <div className="text-xs font-bold tracking-wider">{content.clientName.toUpperCase()}</div>
      <div className="flex gap-2">
        <div className="w-4 h-4 rounded-full bg-gray-200"></div>
        <div className="w-4 h-4 rounded-full bg-gray-200"></div>
      </div>
    </div>
    <div className="w-full aspect-square bg-gray-100 relative group overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-gray-200 to-gray-100 transition-transform duration-500 group-hover:scale-105"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-24 h-24 rounded-full border-4 border-white/40 bg-white/10 shadow-xl flex items-center justify-center backdrop-blur-sm">
           <span className="text-white/60 text-xs font-bold uppercase tracking-widest">Produto</span>
        </div>
      </div>
    </div>
    <div className="p-4 flex flex-col flex-1">
      <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Categoria</div>
      <h3 className="font-bold text-gray-900 text-lg leading-tight mb-2">Kit Essencial Premium</h3>
      
      <div className="flex items-end gap-2 mb-3">
        <span className="text-xl font-bold text-gray-900">R$ 149,90</span>
        <span className="text-xs text-gray-400 line-through mb-1">R$ 199,90</span>
      </div>
      
      <p className="text-xs text-gray-600 mb-4 line-clamp-2">
        Produto de alta qualidade para o seu dia a dia. Design moderno e funcionalidade superior.
      </p>
      
      <div className="mt-auto">
        <button className="w-full bg-black text-white text-sm font-bold py-3 rounded hover:bg-gray-800 transition-colors">
          Adicionar ao Carrinho
        </button>
      </div>
    </div>
  </div>
);


// ==========================================
// PÁGINA PRINCIPAL
// ==========================================

export default function Landing() {
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(`Olá, vim através da apresentação. Gostaria de saber mais sobre as soluções digitais para ${content.clientName}.`);
    window.open(`https://wa.me/${content.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground overflow-x-hidden selection:bg-primary/30 selection:text-white">
      <div className="noise-bg"></div>

      {/* Navegação flutuante minimalista (apenas desktop) */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-40 hidden md:flex items-center gap-1 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 shadow-2xl">
        {['hero', 'problem', 'staircase', 'traffic', 'gmb', 'expectations', 'mockups'].map((id) => (
          <button 
            key={id}
            onClick={() => scrollTo(id)}
            className={`w-2 h-2 rounded-full transition-all duration-300 mx-1 ${activeSection === id ? 'bg-primary w-6' : 'bg-white/30 hover:bg-white/60'}`}
            aria-label={`Ir para seção ${id}`}
          />
        ))}
      </nav>

      {/* SEÇÃO 1: HERO */}
      <section id="hero" className="relative min-h-[100dvh] flex items-center pt-16 pb-20 overflow-hidden">
        {/* Glow de fundo animado */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full opacity-50 animate-pulse pointer-events-none" style={{ animationDuration: '8s' }}></div>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/15 blur-[100px] rounded-full opacity-40 pointer-events-none"></div>

        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            <div className="max-w-2xl">
              <FadeIn>
                <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
                  <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                  Presença Digital Estratégica
                </div>
              </FadeIn>
              
              <FadeIn delay={0.1}>
                <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                  {content.hero.headline}
                </h1>
              </FadeIn>
              
              <FadeIn delay={0.2}>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                  {content.hero.subheadline}
                </p>
              </FadeIn>
              
              <FadeIn delay={0.3}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => scrollTo('problem')}
                    className="inline-flex h-12 md:h-14 items-center justify-center rounded-full bg-foreground text-background px-8 text-base font-bold transition-all hover:scale-105 hover:bg-white/90 active:scale-95"
                  >
                    {content.hero.cta}
                  </button>
                  <button 
                    onClick={handleWhatsAppClick}
                    className="inline-flex h-12 md:h-14 items-center justify-center rounded-full border border-border bg-background/50 backdrop-blur-sm px-8 text-base font-medium transition-all hover:bg-white/5 active:scale-95 group"
                  >
                    Falar com especialista
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </FadeIn>
            </div>

            <div className="relative mx-auto w-full max-w-[320px] lg:max-w-md perspective-[1000px]">
              <FadeIn delay={0.4} className="relative z-10 transform-gpu group">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-30 blur-2xl group-hover:opacity-50 transition-opacity duration-700 rounded-[3rem]"></div>
                <div className="transition-transform duration-700 hover:rotate-y-12 hover:rotate-x-12 hover:-translate-y-4">
                  <WhatsAppMockup />
                </div>
                
                {/* Float elements */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }} 
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -right-6 top-1/4 bg-card border border-border p-3 rounded-xl shadow-xl flex items-center gap-3 glass-card"
                >
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-500" />
                  </div>
                  <div className="text-sm font-bold">Venda rápida</div>
                </motion.div>
                
                <motion.div 
                  animate={{ y: [0, 15, 0] }} 
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                  className="absolute -left-8 bottom-1/4 bg-card border border-border p-3 rounded-xl shadow-xl flex items-center gap-3 glass-card"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <MessageCircle className="w-4 h-4 text-primary" />
                  </div>
                  <div className="text-sm font-bold">Fácil acesso</div>
                </motion.div>
              </FadeIn>
            </div>
            
          </div>
        </div>
      </section>

      {/* SEÇÃO 2: PROBLEMA & DADOS */}
      <section id="problem" className="py-24 relative border-t border-white/5 bg-black/20">
        <div className="container px-4 md:px-6 mx-auto">
          <FadeIn>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-16 text-center max-w-3xl mx-auto">
              {content.problem.title}
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {content.problem.stats.map((stat, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-6 h-full flex flex-col justify-center items-center text-center group hover:bg-white/[0.04] transition-colors">
                  <div className="mb-2">
                    <AnimatedNumber value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground mt-2">{stat.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4}>
            <div className="max-w-4xl mx-auto p-8 md:p-12 rounded-3xl bg-gradient-to-br from-card to-background border border-border relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full"></div>
              <p className="font-display text-xl md:text-3xl font-medium leading-relaxed text-center relative z-10">
                <span className="text-gradient">"{content.problem.conclusion}"</span>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SEÇÃO 3: CAMADAS / ESCADA */}
      <section id="staircase" className="py-24 relative">
        <div className="container px-4 md:px-6 mx-auto">
          <FadeIn>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-16 max-w-3xl">
              {content.staircase.title}
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 relative">
            {/* Linha conectora desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-border to-transparent -z-10"></div>
            
            {content.staircase.steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.2} className="relative">
                <div className={`
                  glass-card rounded-3xl p-8 h-full border-t border-l border-white/10
                  transform transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:border-primary/50 group
                  ${i === 1 ? 'md:mt-8' : ''} 
                  ${i === 2 ? 'md:mt-16' : ''}
                `}>
                  <div className="text-6xl font-display font-bold text-white/5 mb-6 group-hover:text-primary/20 transition-colors">
                    {step.level}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                      {i + 1}
                    </span>
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 4: TRÁFEGO */}
      <section id="traffic" className="py-24 bg-black/40 border-y border-white/5 relative overflow-hidden">
        <div className="absolute -left-1/4 top-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/10 blur-[100px] rounded-full"></div>
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <FadeIn>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-16 text-center">
              {content.traffic.title}
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            <FadeIn delay={0.1}>
              <div className="glass-card rounded-3xl p-8 md:p-10 border border-white/5 hover:border-secondary/30 transition-colors group">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <div className="text-secondary">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c4-4 4-10 4-14a4 4 0 0 0-8 0c0 4 0 10 4 14z"/><path d="M12 22V10"/><path d="M12 14a4 4 0 0 0-4-4"/><path d="M12 14a4 4 0 0 1 4-4"/></svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">{content.traffic.organic.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{content.traffic.organic.description}</p>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="glass-card rounded-3xl p-8 md:p-10 border border-white/5 hover:border-primary/30 transition-colors group">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <div className="text-primary">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 3.82-13.04 1 1 0 0 1 1.77.29 22 22 0 0 1 1.48 11.66"/><path d="m15 12 3 3a22 22 0 0 1-13.04 3.82 1 1 0 0 1-.29 1.77 22 22 0 0 1 11.66 1.48"/></svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">{content.traffic.paid.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{content.traffic.paid.description}</p>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.3}>
            <div className="max-w-4xl mx-auto rounded-2xl bg-gradient-accent p-[2px]">
              <div className="bg-background rounded-[14px] p-6 md:p-8 text-center">
                <p className="text-lg md:text-xl font-medium">
                  {content.traffic.conclusion}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SEÇÃO 5: INSTAGRAM */}
      <section id="instagram" className="py-24 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-500/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <FadeIn>
            <div className="inline-flex items-center rounded-full border border-pink-500/30 bg-pink-500/10 px-3 py-1 text-sm font-medium text-pink-400 mb-6">
              {content.instagram.badge}
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 max-w-3xl">
              {content.instagram.title}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-16 max-w-2xl">
              {content.instagram.description}
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {content.instagram.steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="glass-card rounded-3xl p-7 h-full border border-white/5 hover:border-pink-500/30 transition-colors group">
                  <div className="text-5xl font-display font-bold text-white/5 mb-4 group-hover:text-pink-500/20 transition-colors">
                    {step.num}
                  </div>
                  <h3 className="text-lg font-bold mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4}>
            <div className="max-w-4xl mx-auto rounded-2xl border border-pink-500/20 bg-pink-500/5 p-6 md:p-8 flex items-start gap-4">
              <div className="text-2xl shrink-0">💡</div>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                <span className="text-foreground font-semibold">Dica de ouro: </span>
                {content.instagram.tip.replace('Dica de ouro: ', '')}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SEÇÃO 6: TIKTOK */}
      <section id="tiktok" className="py-24 bg-black/40 border-y border-white/5 relative overflow-hidden">
        <div className="absolute -right-1/4 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/8 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <FadeIn>
            <div className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-400 mb-6">
              {content.tiktok.badge}
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 max-w-3xl">
              {content.tiktok.title}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-16 max-w-2xl">
              {content.tiktok.description}
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {content.tiktok.reasons.map((reason, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="glass-card rounded-3xl p-7 h-full border border-white/5 hover:border-cyan-500/30 transition-colors">
                  <div className="text-4xl mb-4">{reason.icon}</div>
                  <h3 className="text-lg font-bold mb-3">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{reason.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <FadeIn delay={0.2}>
              <div className="glass-card rounded-3xl p-8 border border-white/5">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-sm">🎬</span>
                  Ideias de vídeos para começar hoje
                </h3>
                <ul className="space-y-4">
                  {content.tiktok.ideas.map((idea, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="rounded-3xl p-8 border border-cyan-500/20 bg-cyan-500/5 flex flex-col justify-center">
                <div className="text-5xl mb-6 text-center">🚀</div>
                <p className="text-xl md:text-2xl font-display font-bold text-center mb-4 leading-tight">
                  "{content.tiktok.tip}"
                </p>
                <p className="text-center text-muted-foreground text-sm">
                  O algoritmo do TikTok favorece consistência. Poste 1 vídeo por dia por 30 dias e observe o que acontece.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SEÇÃO 7: GOOGLE MEU NEGÓCIO */}
      <section id="gmb" className="py-24 relative">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <FadeIn>
                <div className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-400 mb-6">
                  Essencial e Gratuito
                </div>
                <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
                  {content.gmb.title}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  {content.gmb.description}
                </p>
                
                <ul className="space-y-4">
                  {[
                    "Apareça no mapa para quem está perto",
                    "Receba e responda avaliações",
                    "Mostre horários de funcionamento",
                    "Atraia clientes sem pagar por clique"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-blue-500" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            </div>
            
            <div className="relative">
              <FadeIn delay={0.2} className="relative z-10 flex justify-center">
                <div className="absolute inset-0 bg-blue-500/20 blur-[80px] rounded-full transform scale-75 z-0"></div>
                <div className="relative z-10 transform-gpu transition-transform duration-700 hover:-translate-y-2 hover:rotate-1">
                  <MapsMockup />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 6: EXPECTATIVAS */}
      <section id="expectations" className="py-24 bg-black/40 border-y border-white/5">
        <div className="container px-4 md:px-6 mx-auto">
          <FadeIn>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-16 text-center">
              {content.expectations.title}
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
            <FadeIn delay={0.1}>
              <div className="glass-card rounded-3xl p-8 border-t border-green-500/20 h-full">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Check className="w-6 h-6 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-400">O que esperar</h3>
                </div>
                <ul className="space-y-6">
                  {content.expectations.good.map((item, i) => (
                    <li key={i} className="flex items-start gap-4 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="glass-card rounded-3xl p-8 border-t border-red-500/20 h-full bg-black/50">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                    <X className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-red-400">O que NÃO esperar</h3>
                </div>
                <ul className="space-y-6">
                  {content.expectations.bad.map((item, i) => (
                    <li key={i} className="flex items-start gap-4 text-muted-foreground opacity-80">
                      <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
          
          <FadeIn delay={0.3}>
            <p className="text-center text-xl md:text-2xl font-medium text-foreground max-w-3xl mx-auto">
              {content.expectations.conclusion}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SEÇÃO 7: MOCKUPS PRÁTICOS */}
      <section id="mockups" className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-primary/10 blur-[150px] pointer-events-none"></div>
        
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
                {content.mockups.title}
              </h2>
              <p className="text-lg text-muted-foreground">
                {content.mockups.subtitle}
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center max-w-5xl mx-auto">
            <FadeIn delay={0.1} className="flex flex-col items-center">
              <div className="mb-8 text-center">
                <h4 className="text-xl font-bold mb-2">Comunicação Direta</h4>
                <p className="text-sm text-muted-foreground">Catálogo integrado ao WhatsApp</p>
              </div>
              <div className="transform-gpu transition-all hover:scale-105 duration-500 relative">
                <div className="absolute -inset-10 bg-gradient-to-tr from-green-500/20 to-transparent blur-3xl -z-10 rounded-full"></div>
                <WhatsAppMockup />
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2} className="flex flex-col items-center mt-12 md:mt-0">
              <div className="mb-8 text-center">
                <h4 className="text-xl font-bold mb-2">Venda 24 horas</h4>
                <p className="text-sm text-muted-foreground">Página de produto com conversão</p>
              </div>
              <div className="transform-gpu transition-all hover:scale-105 duration-500 relative w-full flex justify-center">
                <div className="absolute -inset-10 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl -z-10 rounded-full"></div>
                <div className="w-full max-w-[280px]">
                  <EcommerceMockup />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SEÇÃO 8: CTA FINAL */}
      <section id="cta" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/10 pointer-events-none"></div>
        
        <div className="container px-4 md:px-6 mx-auto relative z-10 text-center">
          <FadeIn>
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium tracking-wide">
              {content.cta.subtitle} 
              <span className="text-foreground font-bold">{content.clientName}</span>
            </div>
            
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-10 max-w-4xl mx-auto leading-tight">
              {content.cta.title}
            </h2>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-lg mx-auto">
              <button 
                onClick={handleWhatsAppClick}
                className="inline-flex h-14 items-center justify-center rounded-full bg-gradient-accent text-white px-8 text-lg font-bold transition-transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(124,58,237,0.3)] hover:shadow-[0_0_40px_rgba(124,58,237,0.5)]"
              >
                {content.cta.primaryBtn}
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              
              <button 
                onClick={handleWhatsAppClick}
                className="inline-flex h-14 items-center justify-center rounded-full border border-border bg-card/50 backdrop-blur px-8 text-lg font-medium transition-all hover:bg-white/5 active:scale-95"
              >
                {content.cta.secondaryBtn}
                <ExternalLink className="ml-2 w-4 h-4 opacity-70" />
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-white/10 bg-black text-center text-sm text-muted-foreground">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {content.consultantName}. Todos os direitos reservados.</p>
          <p>Apresentação comercial exclusiva para <strong className="text-foreground">{content.clientName}</strong></p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all duration-300 group"
        aria-label="Falar no WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <div className="absolute right-full mr-4 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:-translate-x-2 transition-all duration-300 shadow-xl border border-white/10 hidden md:block">
          Falar no WhatsApp
          <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-gray-900 rotate-45 border-r border-t border-white/10"></div>
        </div>
      </button>
    </div>
  );
}
