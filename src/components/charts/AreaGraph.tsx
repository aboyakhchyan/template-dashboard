import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Card, CardTitle } from "../dashboard";

const data = {
  marketplace: 89425,
  totalIncome: 56210,
  lastMonth: 8974,
  statistics: [
    { year: 2011, marketplace: 0, totalIncome: 0, lastMonth: 0 },
    { year: 2012, marketplace: 150, totalIncome: 50, lastMonth: 120 },
    { year: 2013, marketplace: 180, totalIncome: 140, lastMonth: 90 },
    { year: 2014, marketplace: 80, totalIncome: 170, lastMonth: 150 },
    { year: 2015, marketplace: 360, totalIncome: 90, lastMonth: 60 },
    { year: 2016, marketplace: 120, totalIncome: 220, lastMonth: 80 },
    { year: 2017, marketplace: 40, totalIncome: 30, lastMonth: 20 },
  ],
};

export const AreaGraph = () => {
  return (
    <Card className="xl:w-[calc(50%)]">
      <CardTitle title="Email Sent"/>

      <div className="flex justify-around mb-4 w-full text-white">
        <div className="flex flex-col gap-2 items-center">
          <p className="font-semibold text-xl">${data.marketplace}</p>
          <p className="opacity-60 text-sm">Marketplace</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="font-semibold text-xl">${data.totalIncome}</p>
          <p className="text-sm opacity-60">Total Income</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="font-semibold text-xl">${data.lastMonth}</p>
          <p className="text-sm opacity-60">Last Month</p>
        </div>
      </div>
      <AreaChart width={600} height={300} data={data.statistics}>
        <defs>
          <linearGradient id="colorMarketplace" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#2ec7f0" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#2ec7f0" stopOpacity={0} />
          </linearGradient>

          <linearGradient id="colorTotalIncome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#8b7cf6" stopOpacity={0} />
          </linearGradient>

          <linearGradient id="colorLastMonth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#FF9800" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#FF9800" stopOpacity={0} />
          </linearGradient>
        </defs>

        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="year" />
        <YAxis />
        <Tooltip />

        <Area type="monotone" dataKey="marketplace" stroke="#2ec7f0" fill="url(#colorMarketplace)" strokeWidth={2} />

        <Area type="monotone" dataKey="totalIncome" stroke="#4CAF50" fill="url(#colorTotalIncome)" strokeWidth={2} />

        <Area type="monotone" dataKey="lastMonth" stroke="#FF9800" fill="url(#colorLastMonth)" strokeWidth={2} />
      </AreaChart>
    </Card>
  );
};
