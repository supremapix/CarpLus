import { Link } from 'react-router-dom';
import { Disc, Wrench, Navigation, ArrowRight, MessageSquare, MapPin } from 'lucide-react';

export default function MainPaths() {
  const paths = [
    {
      icon: Disc,
      tag: 'Loja de Pneus',
      title: 'Comprar Pneus',
      description:
        'Pneus aro 13 ao 22 das melhores marcas: Pirelli, Michelin, Goodyear, Continental e mais. Montagem e balanceamento sob consulta e até 10x sem juros.',
      primaryTo: '/pneus',
      primaryLabel: 'Ver catálogo de pneus',
      secondaryHref:
        'https://wa.me/554130827282?text=Olá! Gostaria de consultar medidas e valores de pneus na Carplus.',
      secondaryLabel: 'Consultar no WhatsApp',
      secondaryIcon: MessageSquare,
      accentBorder: 'hover:border-primary',
    },
    {
      icon: Wrench,
      tag: 'Oficina Completa',
      title: 'Agendar Serviço',
      description:
        'Alinhamento 3D computadorizado, balanceamento, manutenção de freios, revisão de suspensão, troca de óleo e scanner eletrônico com laudo transparente.',
      primaryTo: '/servicos',
      primaryLabel: 'Ver todos os serviços',
      secondaryHref:
        'https://wa.me/554130827282?text=Olá! Gostaria de agendar uma avaliação mecânica para o meu veículo na Carplus.',
      secondaryLabel: 'Agendar avaliação',
      secondaryIcon: MessageSquare,
      accentBorder: 'hover:border-primary',
    },
    {
      icon: Navigation,
      tag: 'Fácil Acesso no Portão',
      title: 'Como Chegar',
      description:
        'Localização central na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão. Acesso fácil com vagas em frente à loja e rotas rápidas para bairros vizinhos.',
      primaryTo: '/como-chegar',
      primaryLabel: 'Rotas e horários',
      secondaryHref: 'https://maps.app.goo.gl/75ZjiqbsPe9QWrPs7',
      secondaryLabel: 'Abrir no Google Maps',
      secondaryIcon: MapPin,
      accentBorder: 'hover:border-primary',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f6f5f2] py-20 md:py-28" aria-label="Acesso rápido: Pneus, Oficina e Localização" data-testid="main-paths">
      <div className="pointer-events-none absolute -right-32 top-0 size-96 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full border border-primary/25 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary-deep">
            O que você precisa hoje?
          </span>
          <h2 className="text-3xl font-bold uppercase leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-5xl">
            Escolha como a Carplus pode te ajudar
          </h2>
          <p className="mt-4 text-sm text-gray-600 sm:text-base">
            Pneus novos com montagem, oficina mecânica completa e atendimento ágil no Portão, em Curitiba.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {paths.map((p, idx) => {
            const Icon = p.icon;
            const SecIcon = p.secondaryIcon;
            return (
              <div
                key={idx}
                data-testid={`main-path-card-${idx}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-black/5 bg-white p-7 shadow-[0_20px_50px_-30px_rgba(0,0,0,.35)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_30px_60px_-30px_rgba(245,156,0,.5)] sm:p-8"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary to-primary-light transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                <div className="relative">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-ink text-primary shadow-lg transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
                      <Icon size={26} />
                    </div>
                    <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      {p.tag}
                    </span>
                  </div>

                  <h3 className="mb-3 text-2xl font-bold tracking-tight text-ink sm:text-[1.7rem]">
                    {p.title}
                  </h3>

                  <p className="mb-7 text-sm leading-relaxed text-gray-600">
                    {p.description}
                  </p>
                </div>

                <div className="relative space-y-2.5 border-t border-gray-100 pt-5">
                  <Link to={p.primaryTo} className="cp-btn cp-btn-dark w-full group-hover:bg-primary group-hover:text-black">
                    <span>{p.primaryLabel}</span>
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </Link>

                  <a
                    href={p.secondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-700 transition-colors hover:border-primary hover:text-black"
                  >
                    <SecIcon size={14} className="text-primary" />
                    <span>{p.secondaryLabel}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
