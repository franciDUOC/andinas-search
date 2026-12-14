import { describe, expect, it, vi } from "vitest";

const { filtros, orden } = vi.hoisted(() => ({
  filtros: [] as { campo: string; valor: string }[],
  orden: [] as { campo: string; ascendente: boolean }[],
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => {
      filtros.length = 0;
      orden.length = 0;
      const consulta = {
        select: () => consulta,
        eq: (campo: string, valor: string) => {
          filtros.push({ campo, valor });
          return consulta;
        },
        order: async (campo: string, opciones: { ascending: boolean }) => {
          orden.push({ campo, ascendente: opciones.ascending });
          return {
            data: [
              {
                id: "reporte-1",
                machine_id: "maquina-1",
                tipo: "ruido",
                estado: "En atención",
                descripcion: "Ruido en el eje",
                creado_en: "2026-12-14T18:00:00Z",
                reportante: { nombre_completo: "Operario Uno" },
              },
            ],
            error: null,
          };
        },
      };
      return consulta;
    },
  },
}));

import { reportesMaquinaQuery } from "@/lib/reportes";
import { exigirRol } from "@/lib/guard";

describe("Reportes por máquina", () => {
  it("consulta todos los reportes de la máquina elegida, del más nuevo al más antiguo", async () => {
    const queryFn = reportesMaquinaQuery("maquina-1").queryFn;
    if (typeof queryFn !== "function") throw new Error("Falta consulta de reportes");
    const resultado = await queryFn({} as Parameters<typeof queryFn>[0]);

    expect(filtros).toEqual([{ campo: "machine_id", valor: "maquina-1" }]);
    expect(orden).toEqual([{ campo: "creado_en", ascendente: false }]);
    expect(resultado).toHaveLength(1);
    expect(resultado[0]?.estado).toBe("En atención");
  });

  it("solo el supervisor puede entrar a los reportes por máquina", () => {
    expect(() =>
      exigirRol({ userId: "s", email: "", nombre: "Supervisor", rol: "supervisor" }, "supervisor"),
    ).not.toThrow();
    for (const rol of ["tecnico", "operario", "bodega"] as const) {
      expect(() =>
        exigirRol({ userId: "u", email: "", nombre: "Usuario", rol }, "supervisor"),
      ).toThrow();
    }
  });
});
