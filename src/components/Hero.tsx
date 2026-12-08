
import { Star, MapPin, Wrench, Navigation, Phone, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const HIGHLIGHTS = [
  { icon: MapPin, text: 'Portão – Curitiba' },
  { icon: Wrench, text: 'Oficina Full Service' },
  { icon: Phone, text: 'Contato direto' },
  { icon: Star, text: 'Montagem e alinhamento' },
];
const BRANDS = ['PIRELLI', 'MICHELIN', 'GOODYEAR', 'CONTINENTAL', 'FIRESTONE', 'BRIDGESTONE', 'YOKOHAMA', 'PRINX', 'DELINTE'];

export default function Hero() {
  return (
    <section id="inicio" className="cp-grain relative flex min-h-[92svh] items-center overflow-hidden bg-ink" data-testid="home-hero">
      <div className="absolute inset-0">
        <img
          src="/images/hero-fachada-carplus.webp"
          alt="Fachada da Carplus Pneus e Oficina Mecânica no Portão, em Curitiba, ao anoitecer"
          fetchPriority="high"
          width={1808}
          height={1352}
          className="cp-kenburns h-full w-full object-cover object-[65%_center] md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/30 md:bg-gradient-to-r md:from-ink md:via-ink/70 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        <div className="absolute -left-40 top-1/3 size-[32rem] rounded-full bg-primary/20 blur-[120px]" aria-hidden="true" />
      </div>

      <div className="relative z-[2] mx-auto w-full max-w-7xl px-5 pb-32 pt-36 sm:px-6 md:pb-36 md:pt-44 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center md:mx-0 md:items-start md:text-left">
          <p className="cp-rise mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pl-2 pr-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/90 backdrop-blur-md sm:text-xs sm:tracking-[0.18em]">
            <span className="cp-ping relative size-2 rounded-full bg-primary" aria-hidden="true" />
            Carplus Pneus e Oficina · Portão, Curitiba
          </p>
          <h1 className="cp-rise text-balance text-[2.4rem] font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.4rem]" style={{ animationDelay: '.1s' }}>
            Oficina Mecânica e Loja de Pneus no Portão
            <span className="mt-2 block text-primary">em Curitiba</span>
          </h1>
          <div className="cp-rise mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-primary-light" style={{ animationDelay: '.2s' }} aria-hidden="true" />
          <p className="cp-rise mt-6 mb-3 max-w-xl text-base leading-relaxed text-white/90 md:text-lg" style={{ animationDelay: '.25s' }}>
            Pneus e oficina no mesmo endereço. Conheça onde seu carro será atendido e fale com a equipe antes de vir.
          </p>
          <p className="cp-rise mb-9 max-w-xl text-sm leading-relaxed text-white/65" style={{ animationDelay: '.3s' }}>
            Conte o que seu carro precisa ou informe a medida do pneu para consultar opções e solicitar um orçamento.
          </p>

          <div className="cp-rise mb-12 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center md:justify-start" style={{ animationDelay: '.4s' }}>
            <a
              href="https://wa.me/554130827282?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Carplus%20e%20gostaria%20de%20um%20atendimento%20no%20Port%C3%A3o."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-whatsapp-button"
              className="cp-btn cp-btn-whats min-h-14 px-7"
            >
              <MessageSquare size={18} /> Conversar sobre meu carro
            </a>
            <a href="tel:+554130827282" data-testid="hero-phone-button" className="cp-btn cp-btn-ghost min-h-14">
              <Phone size={17} /> (41) 3082-7282
            </a>
            <Link to="/como-chegar" data-testid="hero-directions-button" className="cp-btn cp-btn-primary min-h-14">
              <Navigation size={17} /> Como Chegar
            </Link>
          </div>

          <ul className="cp-rise grid w-full grid-cols-2 gap-2.5 text-left md:grid-cols-4" aria-label="Destaques" style={{ animationDelay: '.5s' }}>
            {HIGHLIGHTS.map((item) => (
              <li key={item.text} className="group flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-3 text-white/90 backdrop-blur-md transition-colors hover:border-primary/50">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-black">
                  <item.icon size={15} />
                </span>
                <span className="font-accent text-[11px] uppercase leading-tight tracking-wider sm:text-xs">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Brand Ticker */}
      <div className="cp-mask-x absolute bottom-0 left-0 right-0 z-[2] overflow-hidden border-t border-white/10 bg-black/40 py-4 backdrop-blur-md">
        <div className="animate-marquee-left flex w-max gap-14 whitespace-nowrap">
          {Array(4).fill(BRANDS).flat().map((brand, i) => (
            <span key={i} className="select-none px-2 font-display text-2xl font-bold italic tracking-tight text-white/25 md:text-3xl">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
