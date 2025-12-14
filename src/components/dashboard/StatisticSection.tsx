import type { IStatisticItem } from "@/types";
import { StatisticItem } from "./StatisticItem";

const statistics: IStatisticItem[] = [
  {
    id: 1,
    title: "Orders",
    value: "1,587",
    type: "order",
    prevPeriod: 11,
  },
  {
    id: 2,
    title: "Revenue",
    value: "$46,782",
    type: "revenue",
    prevPeriod: -29,
  },
  {
    id: 3,
    title: "Avarage price",
    value: "$15,9",
    type: "avarage-price",
    prevPeriod: 0,
  },
  {
    id: 4,
    title: "Product sold",
    value: "1890",
    type: "product-sold",
    prevPeriod: 89,
  },
];

export const StatisticSection = () => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {!!statistics.length && statistics.map((stat) => <StatisticItem key={stat.id} {...stat} />)}
    </section>
  );
};
