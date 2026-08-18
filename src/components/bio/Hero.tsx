import logoVillar from "@/assets/logo-villar.png";

export function Hero() {
  return (
    <header className="flex flex-col items-center pt-16 text-center sm:pt-20">
      <div
        className="flex flex-col items-center gap-4 animate-rise"
        style={{ animationDelay: "80ms" }}
      >
        <img
          src={logoVillar}
          alt="Villar Consultoria Lixo Zero"
          className="w-full max-w-[14rem] drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)] sm:max-w-[16rem]"
        />
        <div className="h-px w-16 bg-gradient-to-r from-transparent via-villar-lime/70 to-transparent" />
      </div>

      <p
        className="mt-14 max-w-[21rem] font-display text-[1.6rem] font-bold leading-[1.28] tracking-[-0.015em] text-white animate-rise sm:mt-16 sm:text-[1.8rem]"
        style={{ animationDelay: "200ms" }}
      >
        Transforme resíduos em<span className="text-villar-glow"></span>{" "}
        <span className="text-villar-glow">Valor real.</span>
      </p>

      <p
        className="mt-5 max-w-[23rem] text-sm leading-[1.75] text-villar-soft/75 animate-rise sm:text-[0.95rem]"
        style={{ animationDelay: "280ms" }}
      >
        Gestão de resíduos para empresas que querem aproveitar melhor seus recursos,
        fortalecer sua responsabilidade ambiental e transformar sustentabilidade em resultados.
      </p>
    </header>
  );
}
