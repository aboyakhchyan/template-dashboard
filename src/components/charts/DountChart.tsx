import { useState } from "react";
import { Cell, Legend, Pie, PieChart, Tooltip } from "recharts";
import { Card, CardTitle } from "../dashboard";

const data = {
  marketplace: 56241,
  totalIncome: 23651,
  statistics: [
    { name: "Download Sales", value: 20, color: "#ffffff" },
    { name: "In-Store Sales", value: 30, color: "#8b7cf6" },
    { name: "Mail-Order Sales", value: 50, color: "#2ec7f0" },
  ],
};

export const DonutChart = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <Card className="xl:w-[calc(25%-1rem)]">
      <CardTitle title="Monthly Earnings" />

      <div className="flex justify-around mb-4 w-full text-white">
        <div className="flex flex-col gap-2 items-center">
          <p className="font-semibold text-xl">${data.marketplace}</p>
          <p className="opacity-60 text-sm">Marketplace</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="font-semibold text-xl">${data.totalIncome}</p>
          <p className="text-sm opacity-60">Total Income</p>
        </div>
      </div>

      <div className="relative">
        <PieChart width={300} height={300}>
          <Pie
            data={data.statistics}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={100}
            dataKey="value"
            onMouseEnter={(_, index) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            {data.statistics.map((stat, index) => (
              <Cell
                key={index}
                fill={stat.color}
                opacity={activeIndex === null ? 1 : activeIndex === index ? 1 : 0.3}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
        <h4 className="absolute top-28 left-22 text-md text-start w-full font-bold text-text-muted ">
          In-Store Sales 30
        </h4>
      </div>
    </Card>
  );
};
