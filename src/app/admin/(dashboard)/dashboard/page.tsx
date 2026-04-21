import {
  getCountOrders,
  getTotalExpenses,
  getTotalMethodPaymentsOfOrders,
  getTotalPaymentsOfOrders,
  getTotalProductsOrders,
} from "@/services/ordersService";
import { Summary } from "./components/Summary";
import { getCountCustomers } from "@/services/customerService";
import { DatePickerWithRange } from "@/components/ui/datepicker";
import { Suspense } from "react";
import DashboardLoading from "./loading";

export const dynamic = "force-dynamic";

export default function Dashboard({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <DashboardContent searchParams={searchParams} />
    </Suspense>
  );
}

async function DashboardContent(props: {
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  const searchParams = await props.searchParams;
  const dateFilter = searchParams?.from
    ? {
        from: searchParams.from ? new Date(searchParams.from) : undefined,
        to: searchParams.to ? new Date(searchParams.to) : undefined,
      }
    : undefined;

  const [
    ordersCount,
    totalPayment,
    customersCount,
    methodPaymentCount,
    bestProducts,
    totalExpenses,
  ] = await Promise.all([
    getCountOrders(dateFilter),
    getTotalPaymentsOfOrders(dateFilter),
    getCountCustomers(dateFilter),
    getTotalMethodPaymentsOfOrders(dateFilter),
    getTotalProductsOrders(dateFilter),
    getTotalExpenses(dateFilter),
  ]);

  const summaryData = {
    ordersCount,
    totalPayment,
    customersCount,
    methodPaymentCount,
    bestProducts,
    totalExpenses,
  };

  return (
    <section className="flex flex-col p-5 gap-3 h-full">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div>
          <DatePickerWithRange />
        </div>
      </div>
      <Summary data={summaryData} />
    </section>
  );
}
