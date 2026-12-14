import { createFileRoute, redirect } from "@tanstack/react-router";
import { cargarSesion } from "@/lib/session";
import { INICIO_POR_ROL } from "@/lib/roles";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Gestor de Mantenimiento · Planta industrial" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
      { name: "description", content: "Sistema genérico de gestión de mantenimiento para plantas industriales." },
      { property: "og:title", content: "Gestor de Mantenimiento" },
      { property: "og:description", content: "Sistema genérico de gestión de mantenimiento para plantas industriales." },
    ],
  }),
  beforeLoad: async () => {
    const sesion = await cargarSesion();
    if (!sesion) throw redirect({ to: "/auth" });
    throw redirect({ to: INICIO_POR_ROL[sesion.rol] });
  },
  component: () => null,
});
