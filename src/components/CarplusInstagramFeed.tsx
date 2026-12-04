import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, Instagram, ShieldCheck } from 'lucide-react';
import './CarplusInstagramFeed.css';

const PROFILE_URL = 'https://www.instagram.com/carpluscwb/';
const EMBED_URL = 'https://www.instagram.com/carpluscwb/embed';

export default function CarplusInstagramFeed() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { once: true, amount: 0.15 });
  const reducedMotion = useReducedMotion();
  // Visible in prerendered/no-JS output; the entrance plays on first view.
  const entrance = (delay: number) => ({
    initial: false as const,
    animate: inView && reducedMotion === false
      ? { opacity: [0, 1], y: [30, 0], transition: { delay, duration: 0.8, ease: 'easeOut' as const } }
      : { opacity: 1, y: 0 },
  });

  return (
    <section ref={section} className="cp-instagram" aria-labelledby="carplus-instagram-titulo" id="instagram-carplus">
      <div className="cp-instagram__light cp-instagram__light--gold" aria-hidden="true" />
      <div className="cp-instagram__light cp-instagram__light--orange" aria-hidden="true" />
      <div className="cp-instagram__light cp-instagram__light--red" aria-hidden="true" />
      <div className="cp-instagram__content">
        <motion.header {...entrance(0)}>
          <p className="cp-instagram__badge">
            <Instagram size={16} aria-hidden="true" /> Social Real @carpluscwb
          </p>
          <h3 id="carplus-instagram-titulo">Siga-nos no Instagram • <span>@carpluscwb</span></h3>
          <p className="cp-instagram__description">
            Acompanhe os bastidores, novos veículos no pátio e histórias reais de clientes que venderam com a Carplus.
            O dia a dia da nossa loja em Curitiba, direto no seu feed.
          </p>
        </motion.header>
        <motion.div {...entrance(0.15)} className="cp-instagram__frame-wrap">
          <div className="cp-instagram__frame">
            <iframe src={EMBED_URL} title="Feed oficial da Carplus no Instagram, @carpluscwb" loading="lazy" scrolling="no" />
          </div>
        </motion.div>
        <motion.div {...entrance(0.30)} className="cp-instagram__actions">
          <a href={PROFILE_URL} target="_blank" rel="noopener" className="cp-instagram__follow">
            <Instagram size={19} aria-hidden="true" />
            <span>Seguir no Instagram Oficial</span>
            <ArrowRight size={18} aria-hidden="true" className="cp-instagram__arrow" />
          </a>
          <span className="cp-instagram__seal">
            <ShieldCheck size={18} aria-hidden="true" /> Comunidade 100% Organizada de Curitiba
          </span>
        </motion.div>
      </div>
    </section>
  );
}
