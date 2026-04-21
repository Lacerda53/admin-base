import { FunctionComponent } from "react";
import { SummaryProps } from "./types";
import { formatPrice } from "@/utils/formatPrice";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CardSummary } from "./Card";

export const Summary: FunctionComponent<SummaryProps> = ({ data }) => {
  const currentMonth = format(new Date(), "LLLL", { locale: ptBR });

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <CardSummary
        title="Faturamento"
        footer={`Em ${currentMonth}`}
        value={formatPrice(data.totalPayment)}
      />
      <CardSummary
        title="Despesas"
        footer={`Em ${currentMonth}`}
        value={formatPrice(data.totalExpenses)}
      />
      <CardSummary
        title="Pedidos"
        footer={`Em ${currentMonth}`}
        value={data.ordersCount.toString()}
      />
      <CardSummary
        title="Clientes Novos"
        footer={`Em ${currentMonth}`}
        value={data.customersCount.toString()}
      />
      <CardSummary
        title="Pagamentos mais usados"
        footer={`Em ${currentMonth}`}
        value={
          <div className="relative mb-2">
            <ul className="text-base">
              {data.methodPaymentCount.map((item, index) => (
                <li key={index}>
                  <span className="text-slate-600 text-sm">
                    {item.paymentMethod}
                  </span>{" "}
                  {item._count.paymentMethod}x
                </li>
              ))}
            </ul>
          </div>
        }
      />
      <CardSummary
        title="Produtos mais pedidos"
        footer={`Em ${currentMonth}`}
        value={
          <div className="relative mb-2">
            <ul className="text-base">
              {data.bestProducts?.map((item, index) => (
                <li key={index}>
                  <span className="text-slate-600 text-sm">{item.name}</span> -{" "}
                  {item.orderCount}x
                </li>
              ))}
            </ul>
          </div>
        }
      />
    </div>
  );
};
