import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { Card, CardTitle } from "../dashboard";

const data = {
  marketplace: 2548,
  totalIncome: 6985,
  statistics: [
    { year: 2005, a: 30, b: 160 },
    { year: 2006, a: 40, b: 180 },
    { year: 2007, a: 70, b: 130 },
    { year: 2008, a: 60, b: 190 },
    { year: 2009, a: 80, b: 140 },
    { year: 2010, a: 90, b: 150 },
    { year: 2011, a: 110, b: 170 },
    { year: 2012, a: 130, b: 160 },
    { year: 2013, a: 150, b: 180 },
    { year: 2014, a: 170, b: 200 },
    { year: 2015, a: 160, b: 190 },
    { year: 2016, a: 180, b: 210 },
  ],
};

export const BarGraph = () => {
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
      <BarChart width={300} height={300} data={data.statistics}>
        <XAxis dataKey="year" interval={0} angle={-30} textAnchor="end" />
        <YAxis domain={[0, 240]} />
        <Tooltip />

        <Bar dataKey="a" stackId="x" fill="#2ec7f0" />
        <Bar dataKey="b" stackId="x" fill="#ffffff" />
      </BarChart>
    </Card>
  );
};
