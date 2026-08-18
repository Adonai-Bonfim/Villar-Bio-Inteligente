import { Trophy } from "lucide-react";

export function AwardBadge() {
  return (
    <div className="villar-glass flex items-center gap-4 rounded-[24px] border border-villar-gold/35 px-6 py-5 shadow-[0_0_40px_-20px_oklch(0.7707_0.1828_126.19/0.6)]">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-villar-gold/40 bg-[radial-gradient(circle_at_32%_26%,oklch(0.7707_0.1828_126.19/0.35),transparent_70%)]">
        <Trophy aria-hidden="true" className="size-6 text-villar-gold" strokeWidth={1.7} />
      </span>
      <div className="min-w-0">
        <p className="font-display text-[0.8rem] font-bold uppercase leading-[1.35] tracking-[0.2em] text-villar-glow">
          <span className="block">Prêmio Consultoria</span>
          <span className="block">Lixo Zero 2025</span>
        </p>
        <p className="mt-2 text-xs leading-[1.6] text-villar-soft/70">
          Uma conquista que reconhece nossa atuação e compromisso com a construção de soluções Lixo Zero.
          <br />
          
        </p>
      </div>
    </div>
  );
}
