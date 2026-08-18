import { ChevronRight } from "lucide-react";
import type { ComponentType } from "react";

import whatsappArtwork from "@/assets/whatsapp-stylized.png";
import websiteArtwork from "@/assets/website-stylized.png";

type SmartLinkCardProps = {
  title: string;
  highlight: string;
  description: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  href: string;
  ariaLabel: string;
  variant?: "default" | "whatsapp" | "website";
};

export function SmartLinkCard({
  title,
  highlight,
  description,
  icon: Icon,
  href,
  ariaLabel,
  variant = "default",
}: SmartLinkCardProps) {
  if (variant === "whatsapp" || variant === "website") {
    const isWhatsapp = variant === "whatsapp";

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className="group relative flex min-h-[190px] overflow-hidden rounded-[32px] border border-villar-lime/30 bg-[radial-gradient(circle_at_82%_48%,rgba(99,255,82,0.28),transparent_32%),linear-gradient(120deg,rgba(1,18,12,0.98),rgba(3,45,24,0.95))] px-6 py-6 shadow-[0_20px_55px_-25px_rgba(0,0,0,0.9),0_0_34px_-12px_rgba(116,255,80,0.45)] transition-all duration-300 ease-premium hover:-translate-y-1 hover:border-villar-lime/60 hover:shadow-[0_24px_65px_-24px_rgba(0,0,0,0.95),0_0_45px_-10px_rgba(116,255,80,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-villar-glow"
      >
        <span className="relative z-10 flex max-w-[58%] flex-col justify-center">
          <span className="mb-4 w-fit rounded-full border border-villar-lime/45 bg-black/35 px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-villar-glow">
            {isWhatsapp ? "Tem dúvidas?" : "Saiba mais"}
          </span>
          <span className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white/90">
            {isWhatsapp ? "Fale conosco" : title}
          </span>
          <span className="mt-1 font-display text-[2.15rem] font-extrabold leading-none tracking-[-0.04em] text-villar-glow">
            {isWhatsapp ? "Contato" : highlight}
          </span>
          <span className="mt-4 text-[0.65rem] leading-relaxed text-villar-soft/70">
            {isWhatsapp ? "Estamos prontos para te atender!" : description}
          </span>
        </span>

        <img
          src={isWhatsapp ? whatsappArtwork : websiteArtwork}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover object-center transition-transform duration-700 ease-premium group-hover:scale-[1.03]"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-transparent"
        />

        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-villar-glow/80 to-transparent" />
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="villar-card group flex min-h-[168px] items-center gap-4 rounded-[32px] sm:gap-5 border border-villar-lime/20 px-6 py-6 sm:min-h-[184px]"
    >
      <span
        aria-hidden="true"
        className="villar-orb flex size-[72px] shrink-0 items-center justify-center rounded-full transition-transform duration-[400ms] ease-premium group-hover:scale-[1.04] sm:size-[88px]"
      >
        <Icon className="relative size-9 text-white sm:size-10" strokeWidth={2.2} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-[0.7rem] font-semibold uppercase leading-none tracking-[0.24em] text-villar-soft/70">
          {title}
        </span>
        <span className="mt-2 block font-display [font-size:clamp(1.5rem,7.5vw,2rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-villar-glow">
          {highlight}
        </span>
        <span className="mt-3 block text-[0.8rem] leading-[1.5] text-villar-soft/65">
          {description}
        </span>
      </span>

      <ChevronRight
        aria-hidden="true"
        className="size-7 shrink-0 text-villar-lime drop-shadow-[0_0_10px_rgba(164,214,56,0.55)] transition-transform duration-[300ms] ease-premium group-hover:translate-x-1"
        strokeWidth={2.5}
      />
    </a>
  );
}
