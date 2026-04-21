import { ReactNode } from "react";

export type SummaryProps = {
  data: {
    ordersCount: number;
    totalPayment: number;
    customersCount: number;
    totalExpenses: number;
    methodPaymentCount: {
      paymentMethod: string;
      _count: {
        paymentMethod: number;
      };
    }[];
    bestProducts: {
      id: string;
      name: string;
      orderCount: number;
    }[];
  };
};

export type CardSummaryProps = {
  title: string;
  footer: string;
  value: string | ReactNode;
};
