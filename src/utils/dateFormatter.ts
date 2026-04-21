import { format, formatDistanceStrict, startOfDay, subDays } from "date-fns";
import { ptBR } from "date-fns/locale";

export function dateFormatter(
  dateIso: Date,
  formatString = "dd/MM/yyyy HH:mm"
) {
  if (!dateIso) return "";
  return format(dateIso, formatString);
}

export const formatDiffBetweenNowAndLastUpdate = (updatedAt: Date) => {
  const limit = startOfDay(subDays(new Date(), 7));

  if (updatedAt >= limit)
    return (
      formatDistanceStrict(new Date(), updatedAt, { locale: ptBR }) + " atrás"
    );

  return format(updatedAt, "dd/MM/yyyy HH:mm");
};
