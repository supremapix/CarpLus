import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import LiteYouTube from './LiteYouTube';

const BASE = 'https://www.carpluspneuseoficina.com.br';
const photos = {
  fachada: { src: '/images/galeria/fachada-fullservice.webp', alt: 'Fachada da Carplus Pneus e Oficina no Portão', caption: 'Identifique a unidade na Av. Presidente Arthur da Silva Bernardes, 1323.' },
  mecanico: { src: '/images/galeria/mecanico-motor.webp', alt: 'Mecânico trabalhando na oficina Carplus', caption: 'Conheça a estrutura de avaliação e manutenção; a foto não identifica um modelo específico.' },
  atendimento: { src: '/images/galeria/atendimento-cliente.webp', alt: 'Atendimento ao cliente na Carplus', caption: 'Converse com a equipe sobre o serviço e o orçamento antes de contratar.' },
  elevador: { src: '/images/galeria/oficina-carros.webp', alt: 'Carros nos elevadores da oficina Carplus', caption: 'Estrutura da oficina no bairro Portão, em Curitiba.' },
  pneus: { src: '/images/galeria/display-pneus.webp', alt: 'Exposição de pneus da Carplus', caption: 'Consulte modelos disponíveis para a medida do seu carro.' },
  montagem: { src: '/images/galeria/montagem-pneu.webp', alt: 'Montagem de pneu na Carplus', caption: 'Confirme quais serviços entram no orçamento.' },
};
const media = {
  workshop: { photos: [photos.fachada,photos.mecanico,photos.elevador], videoId: 'FRSVvo-NW84', title: 'Carplus Pneus e Oficina Mecânica em Curitiba' },
  diagnosis: { photos:[photos.mecanico, photos.elevador, photos.atendimento], videoId: '3DCLHYZjBnw', title: 'Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba' },
  tires: { photos:[photos.pneus,photos.montagem,photos.fachada], videoId:'FRSVvo-NW84', title:'Carplus Pneus e Oficina Mecânica em Curitiba' },
};
export type LocalMediaKind = keyof typeof media;
export function localMediaSchema(kind: LocalMediaKind, canonical: string) {
  return { '@context': 'https://schema.org', '@type': 'ImageGallery', '@id': canonical + '#fotos-carplus', name: 'Fotos reais da Carplus no Portão', image: media[kind].photos.map(p=>({'@type':'ImageObject',contentUrl:BASE+p.src,caption:p.alt,description:p.caption})) };
}
const related = [
  ['Oficina mecânica em Curitiba','/oficina/oficina-mecanica-curitiba'],
  ['Auto Center Curitiba','/centro-automotivo-curitiba'],
  ['Mecânico e auto center perto de mim','/centro-automotivo-perto-de-mim'],
  ['Oficina aberta hoje e horários','/auto-center-aberto-hoje-curitiba'],
  ['Oficina 24 horas: como buscar assistência','/oficina-mecanica-24-horas-curitiba'],
  ['Oficina para Peugeot sob consulta','/oficina-peugeot-curitiba'],
  ['Orçamento de oficina mecânica','/orcamento-oficina-mecanica-curitiba'],
  ['Pneus baratos em Curitiba','/pneus-baratos-curitiba'],
  ['Endereço, Google Maps e Waze','/como-chegar'],
] as const;

export default function CarplusLocalMedia({ kind, currentPath }: { kind: LocalMediaKind; currentPath: string }) {
  const group = media[kind];
  const [photo,setPhoto] = useState(group.photos[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  return <section aria-labelledby="fotos-videos-carplus" className="bg-neutral-900 text-white py-10 px-4 rounded-xl">
    <div className="max-w-5xl mx-auto">
      <h2 id="fotos-videos-carplus" className="text-2xl sm:text-3xl font-bold">Conheça a Carplus: fotos e vídeo oficial</h2>
      <p className="text-neutral-300 mt-2">Fotos da unidade real no Portão, Curitiba. Consulte (41) 3082-7282 para confirmar atendimento.</p>
      <div className="grid gap-3 sm:grid-cols-3 mt-5">
        {group.photos.map(p=><button type="button" key={p.src} aria-label={'Ampliar '+p.alt} onClick={()=>{setPhoto(p);dialog.current?.showModal()}} className="group overflow-hidden rounded-xl text-left border border-neutral-600 bg-neutral-950">
          <img src={p.src} alt={p.alt} width={1200} height={801} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105"/>
          <span className="block p-3">{p.caption}</span>
        </button>)}
      </div>
      <dialog ref={dialog} aria-labelledby="foto-local-titulo" className="m-auto w-[50rem] max-w-[92vw] max-h-[90vh] overflow-auto bg-neutral-950 text-white rounded-xl p-4 backdrop:bg-black/80">
        <div className="flex items-center justify-between gap-4"><h3 id="foto-local-titulo" className="font-bold">{photo.alt}</h3><button type="button" autoFocus onClick={()=>dialog.current?.close()} aria-label="Fechar foto" className="min-h-11 min-w-11 grid place-items-center"><X/></button></div>
        <img src={photo.src} alt={photo.alt} className="w-full max-h-[66vh] object-contain"/>
        <p className="mt-3">{photo.caption}</p>
      </dialog>
      <h3 className="mt-8 mb-3 font-bold text-xl">{group.title}</h3>
      <div className="relative aspect-video max-w-3xl overflow-hidden rounded-xl"><LiteYouTube videoId={group.videoId} title={group.title} poster={group.photos[0].src}/></div>
      <a href={'https://www.youtube.com/watch?v='+group.videoId} className="inline-flex mt-3 min-h-11 items-center text-amber-400 underline" target="_blank" rel="noopener noreferrer">Assistir ao vídeo do canal oficial Carplus Automotiva</a>
      <h3 className="mt-8 mb-3 font-bold text-xl">Encontre o atendimento que você procura</h3>
      <nav aria-label="Guias e serviços Carplus" className="grid sm:grid-cols-2 gap-2">{related.filter(([,path])=>path!==currentPath).map(([name,path])=><Link key={path} to={path} className="min-h-11 flex items-center rounded-lg border border-neutral-600 px-3 text-amber-400 font-medium hover:bg-neutral-800">{name}</Link>)}</nav>
    </div>
  </section>
}
