import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { exigirRol } from "@/lib/guard";
import { reportesMaquinaQuery } from "@/lib/reportes";
import { TEXTO_TIPO } from "@/lib/estados";
import { cn } from "@/lib/utils";
import { maquinaQuery } from "./maquina.$codigo";

export const Route = createFileRoute("/_authenticated/reportes/$codigo")({
  beforeLoad: ({ context }) => exigirRol(context.sesion, "supervisor"),
  loader: async ({ context, params }) => {
    const maquina = await context.queryClient.ensureQueryData(maquinaQuery(params.codigo));
    if (maquina) {
      await context.queryClient.ensureQueryData(reportesMaquinaQuery(maquina.id));
    }
  },
  head: () => ({
    meta: [
      { title: "Reportes por máquina · Gestor de Mantenimiento" },
      { name: "description", content: "Reportes de anomalías registrados para cada máquina." },
      { property: "og:title", content: "Reportes por máquina · Gestor de Mantenimiento" },
      { property: "og:description", content: "Reportes de anomalías registrados para cada máquina." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReportesMaquina,
});

const fecha = (valor: string) =>
  new Date(valor).toLocaleString("es-CL", { dateStyle: "short", timeStyle: "short" });

function ReportesMaquina() {
  const { codigo } = Route.useParams();
  const { data: maquina } = useSuspenseQuery(maquinaQuery(codigo));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button asChild variant="outline" size="icon" className="size-14 shrink-0">
          <Link to="/supervisor" aria-label="Volver al panel de máquinas">
            <ArrowLeft className="size-7" />
          </Link>
        </Button>
        <div className="min-w-0">
          <h1 className="text-3xl font-bold text-foreground">Reportes de la máquina</h1>
          <p className="text-lg text-muted-foreground">
            {maquina ? `${maquina.codigo} · ${maquina.nombre}` : codigo}
          </p>
        </div>
      </div>

      {maquina ? <Lista machineId={maquina.id} /> : <Vacio texto="No existe esa máquina." />}
    </div>
  );
}

function Vacio({ texto }: { texto: string }) {
  return (
    <p className="rounded-xl border-2 border-dashed border-border p-8 text-center text-xl text-muted-foreground">
      {texto}
    </p>
  );
}

function Lista({ machineId }: { machineId: string }) {
  const { data: reportes } = useSuspenseQuery(reportesMaquinaQuery(machineId));

  if (reportes.length === 0) return <Vacio texto="Esta máquina no tiene reportes registrados." />;

  return (
    <>
      <p className="text-xl text-muted-foreground">
        {reportes.length} {reportes.length === 1 ? "reporte registrado" : "reportes registrados"}
      </p>
      <ol className="grid gap-4 lg:grid-cols-2">
        {reportes.map((reporte) => (
          <li key={reporte.id} className="space-y-3 rounded-2xl border-2 border-border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="flex items-center gap-2 text-lg font-bold text-foreground">
                <ClipboardList className="size-6 shrink-0 text-primary" />
                {fecha(reporte.creado_en)}
              </p>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-base font-bold",
                  reporte.estado === "Pendiente de revisión"
                    ? "bg-estado-detenida text-primary-foreground"
                    : reporte.estado === "En atención"
                      ? "bg-estado-mantenimiento text-foreground"
                      : "bg-muted text-foreground",
                )}
              >
                {reporte.estado}
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {TEXTO_TIPO[reporte.tipo] ?? reporte.tipo}
            </p>
            <p className="whitespace-pre-wrap text-lg text-foreground">
              {reporte.descripcion || "Sin descripción"}
            </p>
            <p className="text-lg text-muted-foreground">
              <span className="font-bold">Reportado por: </span>
              {reporte.reportante?.nombre_completo || "Operario sin nombre"}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}
