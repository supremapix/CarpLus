
import { Phone, MapPin, Clock, MessageSquare, Menu, X, Search, ChevronDown, ArrowUpRight, Navigation, Instagram } from 'lucide-react';
import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATALOG_LINKS } from '../data/catalogLinks';

// Carrega o modal de busca (e o catalogo de pneus que ele usa) somente sob demanda.
const GlobalSearch = lazy(() => import('./GlobalSearch'));

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [catalogMenu, setCatalogMenu] = useState<'desktop' | 'mobile' | null>(null);
  const catalogRef = useRef<HTMLDivElement>(null);
  const catalogTriggerRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const searchTriggerRef = useRef<HTMLElement | null>(null);
  const openSearch = () => {
    searchTriggerRef.current = document.activeElement as HTMLElement | null;
    setIsMobileMenuOpen(false);
    setIsSearchOpen(true);
  };

  useEffect(() => {
    setCatalogMenu(null);
  }, [location.key, isMobileMenuOpen]);

  useEffect(() => {
    if (catalogMenu !== 'desktop') return;
    const dismiss = (event: PointerEvent) => {
      if (!catalogRef.current?.contains(event.target as Node)) setCatalogMenu(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCatalogMenu(null);
        catalogTriggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [catalogMenu]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Atalho de teclado Cmd/Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (!isSearchOpen) openSearch();
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    menuRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []).filter((item) => item.getClientRects().length > 0);
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', trapFocus);
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', trapFocus);
      menuTriggerRef.current?.focus();
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    return () => {
      const trigger = searchTriggerRef.current;
      if (trigger?.isConnected && trigger.getClientRects().length) trigger.focus();
      else menuTriggerRef.current?.focus();
    };
  }, [isSearchOpen]);

  const navLinks = [
    { name: 'Início', href: '/#inicio' },
    { name: 'Quem Somos', href: '/quem-somos' },
    { name: 'Catálogos', href: null },
    { name: 'Serviços', href: '/servicos' },
    { name: 'Como Chegar', href: '/como-chegar' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Blog', href: '/blog' },
  ];

  const isActive = (href: string) => (href === '/#inicio' ? location.pathname === '/' : location.pathname.startsWith(href));

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#') && window.location.pathname === '/') {
      e.preventDefault();
      const id = href.replace('/#', '');
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50" data-testid="site-header">
      {/* Top bar */}
      <div className={`overflow-hidden bg-primary text-black text-[10px] font-semibold transition-[max-height] duration-300 md:text-xs ${isScrolled ? 'max-h-0' : 'max-h-10'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><MapPin size={12} /> Portão, Curitiba</span>
            <a href="tel:+554130827282" className="hidden items-center gap-1.5 hover:underline sm:flex"><Phone size={12} /> (41) 3082-7282</a>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5"><Clock size={12} /> Seg-Sex 8h-18h | Sáb 8h-12h</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav aria-label="Navegação principal" className={`relative px-4 transition-[padding,background-color,box-shadow] duration-300 ${isScrolled ? 'cp-glass py-2 shadow-[0_12px_40px_-20px_rgba(0,0,0,.9)]' : 'bg-ink py-3'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
          <Link to="/" className="min-w-0 max-w-[calc(100%-120px)] shrink-0" data-testid="header-logo-link">
            <img loading="lazy"
              src="/images/logos/logo-horizontal.svg"
              alt="Carplus Centro Automotivo"
              width={1182}
              height={168}
              className={`hidden xl:block transition-all duration-300 w-52 2xl:w-64 max-w-full object-contain ${isScrolled ? 'h-10' : 'h-12'}`}
            />
            <img loading="lazy"
              src="/carplus-pneus-oficina-mecanica-full-service-horizontal.svg"
              alt="Carplus Centro Automotivo"
              width={2952}
              height={708}
              className={`xl:hidden transition-all duration-300 w-auto max-w-full object-contain ${isScrolled ? 'h-9' : 'h-11'}`}
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden xl:flex items-center gap-3 whitespace-nowrap">
            <ul className="flex items-center gap-0 rounded-full border border-white/10 bg-white/[0.03] px-1.5 2xl:gap-1 2xl:px-2">
              {navLinks.map((link) => link.href === null ? (
                <li key={link.name} className="relative">
                  <div ref={catalogRef} onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setCatalogMenu(null);
                  }}>
                    <button ref={catalogTriggerRef} type="button" data-testid="desktop-catalog-toggle" aria-expanded={catalogMenu === 'desktop'} aria-controls="desktop-catalog-links" onClick={() => setCatalogMenu(catalogMenu === 'desktop' ? null : 'desktop')} className="inline-flex min-h-11 items-center gap-1 px-2.5 font-display text-[0.88rem] uppercase tracking-wide 2xl:px-3 2xl:text-[0.92rem] text-white/85 transition-colors hover:text-primary">
                      {link.name}<ChevronDown size={15} aria-hidden="true" className={`transition-transform duration-300 ${catalogMenu === 'desktop' ? 'rotate-180 text-primary' : ''}`} />
                    </button>
                    <ul id="desktop-catalog-links" hidden={catalogMenu !== 'desktop'} className="cp-rise absolute left-1/2 top-[calc(100%+14px)] z-10 w-72 -translate-x-1/2 rounded-2xl border border-white/10 bg-graphite/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl">
                      {CATALOG_LINKS.map((catalog) => (
                        <li key={catalog.to}>
                          <Link to={catalog.to} onClick={() => setCatalogMenu(null)} className="group flex min-h-12 items-center justify-between rounded-xl px-4 text-sm font-semibold text-white transition-colors hover:bg-primary hover:text-black">
                            {catalog.label}
                            <ArrowUpRight size={16} className="text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-black" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    onClick={(e) => handleLinkClick(e, link.href!)}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={`cp-link inline-flex min-h-11 items-center px-2.5 font-display text-[0.88rem] uppercase tracking-wide 2xl:px-3 2xl:text-[0.92rem] transition-colors hover:text-primary ${isActive(link.href) ? 'text-primary' : 'text-white/85'}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              onClick={openSearch}
              aria-label="Buscar pneus e serviços"
              data-testid="desktop-search-button"
              className="group flex min-h-11 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 transition-colors hover:border-primary/60"
            >
              <Search size={15} className="text-white/50 transition-colors group-hover:text-primary" />
              <span className="hidden text-xs text-white/50 2xl:inline">Buscar...</span>
              <kbd className="ml-1 hidden rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] text-white/40 2xl:inline"><span>⌘</span>K</kbd>
            </button>
            <a
              href="https://wa.me/554130827282"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="header-whatsapp-button"
              className="cp-btn cp-btn-whats !min-h-11 !px-5 !text-xs"
            >
              <MessageSquare size={15} /> WhatsApp
            </a>
          </div>

          {/* Mobile: busca + menu */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Buscar pneus e serviços"
              data-testid="mobile-search-button"
              className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:border-primary"
            >
              <Search size={19} />
            </button>
            <button
              type="button"
              data-testid="mobile-menu-open-button"
              className="flex h-11 items-center gap-2 rounded-full bg-primary pl-4 pr-3.5 font-display text-sm uppercase tracking-wider text-black shadow-[0_8px_24px_-10px_rgba(245,156,0,.8)] transition-transform active:scale-95"
              onClick={() => setIsMobileMenuOpen(true)}
              ref={menuTriggerRef}
              aria-label="Abrir menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <span className="hidden min-[380px]:inline">Menu</span>
              <Menu size={20} />
            </button>
          </div>
        </div>
        <div className={`cp-hairline absolute inset-x-0 bottom-0 transition-opacity duration-300 ${isScrolled ? 'opacity-100' : 'opacity-40'}`} />
      </nav>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && <div
        ref={menuRef}
        id="mobile-navigation"
        data-testid="mobile-navigation"
        className="fixed inset-0 z-[60] flex justify-end"
        aria-hidden={!isMobileMenuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Menu principal"
      >
        <div className="cp-backdrop absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} aria-hidden="true" />
        <div className="cp-drawer relative flex h-full w-full max-w-md flex-col overflow-hidden bg-ink text-white shadow-2xl">
          {/* Cabeçalho com foto da Carplus */}
          <div className="relative shrink-0 overflow-hidden">
            <img src="/images/galeria/fachada-fullservice.webp" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/80 to-ink" />
            <div className="relative flex items-center justify-between p-4">
              <img loading="lazy"
                src="/carplus-pneus-oficina-mecanica-full-service-horizontal.svg"
                alt="Carplus Centro Automotivo"
                width={2952}
                height={708}
                className="h-9 w-auto max-w-[calc(100%-56px)] object-contain"
              />
              <button type="button" data-testid="mobile-menu-close-button" onClick={() => setIsMobileMenuOpen(false)} className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-transform hover:rotate-90 hover:bg-primary hover:text-black" aria-label="Fechar menu">
                <X size={22} />
              </button>
            </div>
            <div className="relative px-5 pb-5">
              <button
                type="button"
                onClick={openSearch}
                data-testid="mobile-drawer-search"
                className="flex min-h-12 w-full items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 text-left text-sm text-white/70 backdrop-blur transition-colors hover:border-primary"
              >
                <Search size={18} className="shrink-0 text-primary" />
                Buscar pneus e serviços
              </button>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-7 overflow-y-auto overscroll-contain px-5 pb-10 pt-2">
            <div>
              <p className="cp-eyebrow mb-3">Menu principal</p>
              <div className="cp-stagger flex flex-col">
                {navLinks.map((link, i) => link.href === null ? (
                  <div key={link.name} className="border-b border-white/[0.07]">
                    <button type="button" data-testid="mobile-catalog-toggle" aria-expanded={catalogMenu === 'mobile'} aria-controls="mobile-catalog-links" onClick={() => setCatalogMenu(catalogMenu === 'mobile' ? null : 'mobile')} className="group flex min-h-14 w-full items-center gap-4 text-left font-display text-xl uppercase tracking-wide transition-colors hover:text-primary">
                      <span className="w-6 font-sans text-[11px] font-semibold text-primary/70">{String(i + 1).padStart(2, '0')}</span>
                      <span className="flex-1">{link.name}</span>
                      <span className={`flex size-8 items-center justify-center rounded-full border border-white/15 transition-transform duration-300 ${catalogMenu === 'mobile' ? 'rotate-180 border-primary bg-primary text-black' : ''}`}><ChevronDown size={16} aria-hidden="true" /></span>
                    </button>
                    <ul id="mobile-catalog-links" hidden={catalogMenu !== 'mobile'} className="mb-3 ml-10 space-y-1.5">
                      {CATALOG_LINKS.map((catalog) => (
                        <li key={catalog.to}>
                          <Link to={catalog.to} onClick={() => { setCatalogMenu(null); setIsMobileMenuOpen(false); }} className="flex min-h-12 items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-white transition-colors hover:border-primary hover:bg-primary hover:text-black">{catalog.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={(e) => handleLinkClick(e, link.href!)}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={`group flex min-h-14 items-center gap-4 border-b border-white/[0.07] font-display text-xl uppercase tracking-wide transition-colors hover:text-primary ${isActive(link.href) ? 'text-primary' : ''}`}
                  >
                    <span className="w-6 font-sans text-[11px] font-semibold text-primary/70">{String(i + 1).padStart(2, '0')}</span>
                    <span className="flex-1">{link.name}</span>
                    <ArrowUpRight size={18} className="text-white/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" aria-hidden="true" />
                  </Link>
                ))}
                {/* Links institucionais */}
                <Link
                  to="/contato"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group flex min-h-14 items-center gap-4 border-b border-white/[0.07] font-display text-xl uppercase tracking-wide transition-colors hover:text-primary"
                >
                  <span className="w-6 font-sans text-[11px] font-semibold text-primary/70">08</span>
                  <span className="flex-1">Contato</span>
                  <ArrowUpRight size={18} className="text-white/30 transition-all group-hover:text-primary" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <p className="cp-eyebrow">Fale com a equipe</p>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://wa.me/554130827282"
                  data-testid="mobile-drawer-whatsapp"
                  className="col-span-2 flex items-center gap-3.5 rounded-2xl bg-gradient-to-br from-[#2fe073] to-[#159a47] p-4 text-white shadow-lg shadow-emerald-900/40 transition-transform active:scale-[.98]"
                >
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/20">
                    <MessageSquare size={22} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-lg font-bold leading-tight">WhatsApp</p>
                    <p className="text-xs text-white/90">Falar com consultor</p>
                  </div>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>

                <a
                  href="tel:+554130827282"
                  data-testid="mobile-drawer-phone"
                  className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-primary"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-black">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight">(41) 3082-7282</p>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/50">Ligar agora</p>
                  </div>
                </a>

                <Link
                  to="/como-chegar"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="mobile-drawer-directions"
                  className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-primary"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-primary">
                    <Navigation size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight">Como Chegar</p>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/50">Rotas e horários</p>
                  </div>
                </Link>
              </div>

              <address className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 not-italic">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">Portão – Curitiba</p>
                  <p className="mt-0.5 text-xs text-white/60">Av. Pres. Arthur da Silva Bernardes, 1323</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/50"><Clock size={12} className="text-primary" /> Seg-Sex 8h-18h | Sáb 8h-12h</p>
                </div>
              </address>
              <a href="https://www.instagram.com/carpluscwb/" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50 hover:text-primary">
                <Instagram size={15} /> @carpluscwb
              </a>
            </div>
          </div>
        </div>
      </div>}

      {/* Global Search Modal — montado (e o catalogo carregado) apenas apos abrir a busca */}
      {isSearchOpen && (
        <Suspense fallback={<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6 text-white" role="dialog" aria-modal="true" aria-label="Carregando busca"><div><p role="status">Carregando busca de pneus e serviços…</p><button autoFocus type="button" onKeyDown={(event) => { if (event.key === 'Tab') event.preventDefault(); }} className="mt-4 min-h-11 rounded border border-white px-4" onClick={() => setIsSearchOpen(false)}>Cancelar busca</button></div></div>}>
          <GlobalSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </Suspense>
      )}
    </header>
  );
}
