import { AreaGraph, BarGraph, DonutChart } from "../charts";

export const GraphSection = () => {
  return (
    <section className="flex flex-col gap-5 xl:flex-row">
      <DonutChart />
      <AreaGraph />
      <BarGraph />
    </section>
  );
};
