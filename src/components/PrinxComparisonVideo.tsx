import { useState } from 'react';
import { Play } from 'lucide-react';

const VIDEO_ID = 'ankViOsnoA4';
const TITLE = 'Pneu é tudo igual? PRINX x marca tradicional';
export const PRINX_BLOG_URL = '/blog/etiqueta-inmetro-pneus-como-ler#video-prinx';
export const isPrinx = (brand: string) => brand.trim().toLowerCase() === 'prinx';

export default function PrinxComparisonVideo() {
  const [active, setActive] = useState(false);
  return (
    <section id="video-prinx" aria-labelledby="video-prinx-title" className="scroll-mt-32 rounded-2xl border border-gray-200 bg-gray-50 p-4 sm:p-6">
      <h2 id="video-prinx-title" className="mb-2 text-xl font-black text-dark">{TITLE}</h2>
      <p className="mb-4 text-gray-700">Veja a comparação lado a lado em vídeo. Para escolher seu pneu, confira a medida, os índices de carga e velocidade e a etiqueta do modelo exato. O vídeo não confirma a compatibilidade com seu veículo.</p>
      <div className="relative mx-auto aspect-[9/16] w-full max-w-xs overflow-hidden rounded-xl bg-dark">
        {active ? (
          <iframe autoFocus className="absolute inset-0 h-full w-full border-0" title={TITLE} src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`} referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <button type="button" onClick={() => setActive(true)} className="absolute inset-0 grid w-full place-content-center justify-items-center gap-3 px-4 text-center font-bold text-white focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white" aria-label={`Carregar vídeo: ${TITLE}`}>
            <Play size={40} aria-hidden="true" />
            <span>Carregar vídeo</span>
          </button>
        )}
      </div>
      <a className="mt-4 inline-flex min-h-11 items-center font-bold text-dark underline underline-offset-4" href={`https://www.youtube.com/shorts/${VIDEO_ID}`} target="_blank" rel="noopener noreferrer">Assistir no YouTube (nova aba)</a>
    </section>
  );
}
