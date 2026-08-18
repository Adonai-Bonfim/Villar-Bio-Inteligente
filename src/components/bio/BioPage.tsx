import { Globe } from "lucide-react";

import heroImage from "@/assets/background-villar.png";

import { AwardBadge } from "./AwardBadge";
import { FooterMessage } from "./FooterMessage";
import { Hero } from "./Hero";
import { SmartLinkCard } from "./SmartLinkCard";
import { WhatsappIcon } from "./icons";

const WHATSAPP_NUMBER = "5571991897584";
const WHATSAPP_MESSAGE =
  "Olá! Vim através do Instagram e quero saber mais sobre a Consultoria Lixo Zero.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const SITE_URL = "https://villareco.com.br";

export function BioPage() {
  return (
    <main className="relative min-h-screen bg-villar-ink">
      <div className="relative mx-auto min-h-screen w-full max-w-[520px] overflow-hidden shadow-[0_0_120px_-40px_rgba(0,0,0,0.9)]">
        <img
          src={heroImage}
          alt="Profissional com luva segurando uma sacola verde de materiais recicláveis em meio à vegetação"
          width={1024}
          height={1536}
          fetchPriority="high"
          className="pointer-events-none absolute -top-6 -left-[4%] h-auto w-[108%] max-w-none translate-x-3 brightness-[0.88]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.19_0.042_247.01/0.99),oklch(0.19_0.042_247.01/0.9)_45%,oklch(0.19_0.042_247.01/0.58)_78%,oklch(0.19_0.042_247.01/0.42))]"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.7707_0.1828_126.19/0.18),transparent_70%)] blur-2xl"
        />

        <div className="relative flex min-h-screen flex-col px-6 pb-10">
          <Hero />

          <div className="mt-16 animate-rise" style={{ animationDelay: "320ms" }}>
            <AwardBadge />
          </div>

          <div className="mt-8 flex flex-col gap-4">
            <div className="animate-rise" style={{ animationDelay: "440ms" }}>
              <SmartLinkCard
                title="Falar no"
                highlight="WhatsApp"
                description="Atendimento rápido e direto"
                icon={WhatsappIcon}
                href={WHATSAPP_URL}
                ariaLabel="Falar no WhatsApp com a Villar Consultoria"
                variant="whatsapp"
              />
            </div>
            <div className="animate-rise" style={{ animationDelay: "560ms" }}>
              <SmartLinkCard
                title="Acessar nosso"
                highlight="Site"
                description="Conheça nossos serviços e soluções"
                icon={Globe}
                href={SITE_URL}
                ariaLabel="Acessar o site oficial da Villar Consultoria"
                variant="website"
              />
            </div>
          </div>

          <div className="mt-auto animate-rise pt-14" style={{ animationDelay: "700ms" }}>
            <FooterMessage />
          </div>
        </div>
      </div>
    </main>
  );
}
