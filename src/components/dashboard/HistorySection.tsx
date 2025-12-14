import { LatestOrders } from "./LatestOrders";
import { LatestTransactions } from "./LatestTransactions";

export const HistorySection = () => {
  return (
    <section className="flex flex-col gap-5 xl:flex-row">
      <LatestTransactions />
      <LatestOrders />
    </section>
  );
};
