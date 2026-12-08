import { GOOGLE_REVIEW_SUMMARY as reviews } from '../data/reviewSummary';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Play, Star } from 'lucide-react';

const evidence = [
  { title: 'Pneus e oficina no mesmo endereço', text: 'Venda e montagem de pneus, alinhamento, freios e suspensão no Portão, em Curitiba.', image: '/images/galeria/oficina-carros.webp', alt: 'Área da Carplus com veículos nos elevadores', link: '/servicos', action: 'Conhecer os serviços' },
  { title: 'Conheça a estrutura antes de vir', text: 'Veja a fachada e os espaços da Carplus. Saiba onde seu carro será atendido.', image: '/images/galeria/fachada-fullservice.webp', alt: 'Fachada identificada da Carplus Pneus e Oficina', link: '/quem-somos', action: 'Ver mais fotos da Carplus' },
  { title: 'Fale diretamente com a equipe', text: 'Conte o que seu carro precisa, tire suas dúvidas e consulte os próximos passos pelo WhatsApp.', image: '/images/galeria/atendimento-cliente.webp', alt: 'Conversa durante atendimento na área de oficina da Carplus', link: '/contato', action: 'Ver canais de atendimento' },
];

export default function HomeTrust() {
  return <section id="por-que-confiar" aria-labelledby="home-trust-title" className="scroll-mt-28 bg-white py-20 md:py-28" data-testid="home-trust">
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
      <div className="mb-12 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <header className="max-w-3xl">
          <p className="cp-eyebrow mb-4 !text-primary-deep">Conheça a Carplus</p>
          <h2 id="home-trust-title" className="text-4xl font-bold leading-[1.05] text-ink sm:text-5xl md:text-6xl">Por que confiar <span className="text-primary">na Carplus?</span></h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">Conheça onde seu carro será atendido e fale com a equipe antes de vir. Nossa estrutura, nossos serviços e nossos canais estão aqui para você conferir.</p>
        </header>
        <div className="relative overflow-hidden rounded-[1.75rem] bg-ink p-6 text-white shadow-xl">
          <div className="absolute -right-10 -top-10 size-40 rounded-full bg-primary/30 blur-2xl" aria-hidden="true" />
          <div className="relative flex items-center gap-4">
            <p className="font-display text-6xl leading-none text-primary">{reviews.ratingDisplay}</p>
            <div><div className="flex gap-0.5 text-primary" aria-hidden="true">{[0,1,2,3,4].map(i => <Star key={i} size={16} fill="currentColor" />)}</div><p className="mt-1 text-sm font-bold">{reviews.ratingDisplay} de 5 em {reviews.count} avaliações no Google</p></div>
          </div>
          <p className="relative mt-3 text-xs text-white/55">Dados consultados em {reviews.checkedDateDisplay}. A nota e o total podem mudar.</p>
          <a href={reviews.source} target="_blank" rel="noopener noreferrer" className="relative mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary underline-offset-4 hover:underline">Ver avaliações no Google<ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {evidence.map((item, i) => <article key={item.title} className="group relative overflow-hidden rounded-[1.75rem] border border-gray-200 bg-white">
          <div className="relative overflow-hidden">
            <img src={item.image} alt={item.alt} loading="lazy" decoding="async" width={800} height={450} className="aspect-[4/3] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <span className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full bg-primary font-display text-sm text-black shadow-lg">0{i + 1}</span>
          </div>
          <div className="p-6 md:p-7"><h3 className="mb-3 text-xl font-bold leading-tight text-ink md:text-2xl">{item.title}</h3><p className="mb-5 leading-relaxed text-gray-600">{item.text}</p><Link to={item.link} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-primary-deep">{item.action}<span className="flex size-7 items-center justify-center rounded-full bg-primary/15 text-primary-deep transition-transform group-hover:translate-x-1"><ArrowRight size={14} aria-hidden="true" /></span></Link></div>
        </article>)}
      </div>
      <div className="cp-grain relative mt-8 grid items-center overflow-hidden rounded-[1.75rem] bg-ink text-white md:grid-cols-2">
        <div className="relative aspect-video bg-black">
          <a href="https://www.youtube.com/watch?v=xlwso3EmUog" target="_blank" rel="noopener noreferrer" aria-label="Assistir ao vídeo da Carplus no YouTube" className="group relative block h-full"><img src="/images/video/carplus-revisao-poster.jpg" alt="Capa do vídeo da Carplus sobre preparação para viagens" loading="lazy" width={480} height={360} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /><span className="absolute inset-0 flex items-center justify-center"><span className="cp-ping relative flex size-20 items-center justify-center rounded-full bg-primary text-black shadow-2xl"><Play size={30} fill="currentColor" className="relative z-[1] ml-1" /></span></span><span className="absolute bottom-4 left-4 rounded-full bg-black/80 px-4 py-2 text-sm font-bold text-white backdrop-blur">Assistir no YouTube</span></a>
        </div>
        <div className="relative z-[2] p-7 md:p-10">
          <h3 className="mb-3 text-2xl font-bold md:text-3xl">Vídeo da Carplus: preparação para viagens</h3>
          <p className="mb-3 leading-relaxed text-white/80">Assista ao conteúdo da Carplus sobre revisão e preparação do carro para viagens.</p>
          <p className="mb-6 text-sm text-white/55">O vídeo abre no YouTube em uma nova aba. Nenhum player externo é carregado nesta página.</p>
          <a href="https://wa.me/554130827282?text=Ol%C3%A1!%20Vi%20a%20estrutura%20da%20Carplus%20no%20site%20e%20gostaria%20de%20conversar%20sobre%20meu%20carro." target="_blank" rel="noopener noreferrer" className="cp-btn cp-btn-whats"><MessageSquare size={18} aria-hidden="true" />Conversar sobre meu carro</a>
          <p className="mt-5 text-sm text-white/70">Atendemos também carros antigos. Informe o modelo do carro e o que precisa. Para pneus, envie também a medida.</p>
          <Link to="/manutencao-automotiva-curitiba" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4">Não sabe qual serviço procurar? Veja orientações por sintoma<ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  </section>;
}
