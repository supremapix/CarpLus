import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Copy, MessageCircle, Phone, Share2, X } from 'lucide-react';

/** One global, keyboard-accessible set of actions, including editorial routes. */
export default function FloatingActions() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('');
  const [context, setContext] = useState({ title: '', url: '', image: '' });
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const close = () => { setOpen(false); trigger.current?.focus(); };
  useEffect(() => { setOpen(false); setStatus(''); }, [location.pathname, location.search]);
  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); close(); }
      if (event.key === 'Tab' && panel.current) {
        const items = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href], button, input'));
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open]);
  const text = `Confira esta página da Carplus: ${context.title}`;
  const encodedUrl = encodeURIComponent(context.url);
  const encodedText = encodeURIComponent(text);
  const links = [
    ['WhatsApp', `https://wa.me/?text=${encodeURIComponent(`${text}\n${context.url}`)}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`],
    ['X', `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`],
    ['Pinterest', `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedText}&media=${encodeURIComponent(context.image)}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`],
    ['Threads', `https://www.threads.net/intent/post?text=${encodeURIComponent(`${text}\n${context.url}`)}`],
  ];
  const copy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(`${text}\n${context.url}`);
      setStatus('Texto e link copiados. Cole onde quiser recomendar.');
    } catch { setStatus('Não foi possível copiar automaticamente. Selecione e copie o link abaixo.'); }
  };
  return <>
    <div aria-hidden="true" className="cp-glass fixed inset-x-0 bottom-0 z-30 border-t border-white/10 md:hidden" style={{ height: 'calc(4.25rem + env(safe-area-inset-bottom))' }} />
    <div className="fixed bottom-2.5 left-3 z-40 md:bottom-5 md:left-5" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <button ref={trigger} type="button" aria-label="Compartilhar esta página" aria-expanded={open} aria-controls="global-share-panel" data-testid="floating-share-button"
        className="flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-ink/90 px-4 text-sm font-semibold text-white shadow-xl shadow-black/30 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
        onClick={() => {
          if (open) { close(); return; }
          setContext({ title: document.title, url: window.location.href, image: document.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.content ?? '' });
          setStatus(''); setOpen(true);
        }}><Share2 size={19} aria-hidden="true" /><span className="hidden sm:inline">Compartilhar</span></button>
    </div>
    {open && <div className="fixed inset-0 z-[1100] flex items-end justify-start bg-black/40 p-4 sm:items-center" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div ref={panel} id="global-share-panel" role="dialog" aria-modal="true" aria-labelledby="global-share-title" className="w-full max-w-sm max-h-[85dvh] overflow-y-auto rounded-3xl bg-white p-6 text-dark shadow-2xl">
        <div className="flex items-center justify-between gap-3"><h2 id="global-share-title" className="text-xl">Recomendar esta página</h2><button type="button" onClick={close} aria-label="Fechar compartilhamento" className="min-h-11 min-w-11 flex items-center justify-center"><X aria-hidden="true" /></button></div>
        <p className="my-3 text-sm">Compartilhe o título e o link. A publicação só acontece se você confirmar na rede escolhida.</p>
        <div className="grid grid-cols-2 gap-2">{links.map(([name, href]) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center rounded-xl border border-gray-200 px-3 text-base font-semibold transition-colors hover:border-primary hover:bg-primary/10" aria-label={`Compartilhar no ${name} (abre nova aba)`}>{name}</a>)}</div>
        <button type="button" onClick={copy} className="cp-btn cp-btn-primary mt-3 w-full"><Copy size={18} aria-hidden="true" />Copiar texto e link</button>
        <p role="status" aria-live="polite" className="my-2 text-sm">{status}</p>
        <label className="block text-sm font-semibold" htmlFor="share-page-url">Link desta página</label><input id="share-page-url" readOnly value={context.url} onFocus={(e) => e.currentTarget.select()} className="mt-1 w-full min-h-11 rounded border border-gray-400 p-2 text-sm" />
      </div>
    </div>}
    <div className="fixed bottom-2.5 right-3 z-40 flex flex-row gap-2 md:bottom-5 md:right-5 md:flex-col md:gap-3" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <a href="tel:+554130827282" aria-label="Ligar para Carplus: (41) 3082-7282" data-testid="floating-phone-button" className="flex size-12 items-center justify-center rounded-full border border-white/15 bg-primary text-black shadow-xl shadow-primary/30 transition-transform hover:-translate-y-0.5 md:size-14"><Phone size={21} aria-hidden="true" /></a>
      <a href="https://wa.me/554130827282" target="_blank" rel="noopener noreferrer" aria-label="Consultar Carplus no WhatsApp (abre nova aba)" data-testid="floating-whatsapp-button" className="cp-ping relative flex size-12 items-center justify-center rounded-full bg-green-700 text-white shadow-xl shadow-emerald-900/40 transition-transform hover:-translate-y-0.5 md:size-14"><MessageCircle size={23} aria-hidden="true" className="relative z-[1]" /></a>
    </div>
  </>;
}
