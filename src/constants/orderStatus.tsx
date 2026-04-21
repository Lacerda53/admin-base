import {
  CheckSquare,
  ChefHat,
  Motorcycle,
  Receipt,
  X,
} from "@phosphor-icons/react";
import { JSX } from "react";

export const orderStatus: { [key: string]: string } = {
  ORDER_CANCELLED: "Cancelado",
  ORDER_RECEIVED: "Pedido Recebido",
  ORDER_PREPARING: "Em Preparo",
  ORDER_OUT_FOR_DELIVERY: "Saiu para Entrega",
  ORDER_DELIVERED: "Entregue",
};

export const statusColor: { [key: string]: string } = {
  ["ORDER_RECEIVED"]: "bg-blue-100 text-blue-800",
  ["ORDER_PREPARING"]: "bg-amber-100 text-amber-800",
  ["ORDER_OUT_FOR_DELIVERY"]: "bg-slate-200 text-slate-800",
  ["ORDER_DELIVERED"]: "bg-green-200 text-green-800",
  ["ORDER_CANCELLED"]: "bg-red-100 text-red-800",
};

export const statusIcon: { [key: string]: JSX.Element } = {
  ["ORDER_RECEIVED"]: (
    <Receipt weight="fill" className="w-6 h-6 text-blue-500" />
  ),
  ["ORDER_PREPARING"]: (
    <ChefHat weight="fill" className="w-6 h-6 text-amber-500" />
  ),
  ["ORDER_OUT_FOR_DELIVERY"]: (
    <Motorcycle weight="fill" className="w-6 h-6 text-slate-500" />
  ),
  ["ORDER_DELIVERED"]: (
    <CheckSquare weight="fill" className="w-6 h-6 text-green-500" />
  ),
  ["ORDER_CANCELLED"]: <X weight="fill" className="w-6 h-6 text-red-500" />,
};
