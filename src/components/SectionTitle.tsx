interface SectionTitleProps {
  prefix: string;        // e.g. "NOSSOS"
  highlight: string;     // e.g. "SERVIÇOS" — rendered in orange
  className?: string;
  darkBg?: boolean;      // Para fundos escuros, o prefix fica branco
}

export default function SectionTitle({ prefix, highlight, className = '', darkBg = false }: SectionTitleProps) {
  return (
    <div className={`text-center md:text-left max-w-[680px] mx-auto md:mx-0 mb-10 ${className}`}>
      <span className="mx-auto mb-4 block h-1 w-14 rounded-full bg-gradient-to-r from-primary to-primary-light md:mx-0" aria-hidden="true" />
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase leading-[1.08] tracking-tight text-balance">
        <span className={darkBg ? 'text-white' : 'text-ink'}>{prefix}</span>{' '}
        <span className="text-primary">{highlight}</span>
      </h2>
    </div>
  );
}
