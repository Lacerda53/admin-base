import { DateRange } from "react-day-picker";

export function filterByDateRange(dateRange?: DateRange) {
  if (!dateRange?.from) {
    // Se não houver data selecionada, retorna o filtro do mês atual
    const currentDate = new Date();
    const firstDayOfMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1
    );
    const lastDayOfMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      0
    );

    return {
      createdAt: {
        gte: firstDayOfMonth,
        lte: lastDayOfMonth,
      },
    };
  }

  return {
    createdAt: {
      gte: dateRange.from,
      lte: dateRange.to ?? dateRange.from,
    },
  };
}
