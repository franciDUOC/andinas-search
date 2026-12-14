import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type ReporteMaquina = {
  id: string;
  tipo: string;
  descripcion: string | null;
  estado: string;
  creado_en: string;
  reportante: { nombre_completo: string } | null;
};

export const reportesMaquinaQuery = (machineId: string) =>
  queryOptions({
    queryKey: ["reportes-maquina", machineId],
    queryFn: async (): Promise<ReporteMaquina[]> => {
      const { data, error } = await supabase
        .from("anomaly_reports")
        .select(
          "id,tipo,descripcion,estado,creado_en,reportante:profiles!anomaly_reports_reportado_por_fkey(nombre_completo)",
        )
        .eq("machine_id", machineId)
        .order("creado_en", { ascending: false });
      if (error) throw error;
      return (data ?? []) as unknown as ReporteMaquina[];
    },
  });
