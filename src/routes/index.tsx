import { createFileRoute } from "@tanstack/react-router";

import { BioPage } from "@/components/bio/BioPage";

const TITLE = "Villar Consultoria Lixo Zero";
const DESCRIPTION =
  "Consultoria especializada em gestão de resíduos, sustentabilidade e soluções Lixo Zero.";

export const Route = createFileRoute("/")({
  component: BioPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "theme-color", content: "#021D13" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});
