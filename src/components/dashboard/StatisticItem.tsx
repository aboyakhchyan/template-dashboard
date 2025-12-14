import { getSign, getStatisticColor, getStatisticIcon } from "@/utils";

interface IStatisticItemProps {
  title: string;
  value: string;
  type: "order" | "product-sold" | "avarage-price" | "revenue";
  prevPeriod: number;
}

export const StatisticItem: React.FC<IStatisticItemProps> = ({ title, value, type, prevPeriod }) => {
  return (
    <div className="flex flex-col h-max p-5 gap-3 font-urbanist rounded-sm text-white bg-primary-100">
      <div className="flex flex-row justify-between">
        <div className="flex flex-col gap-3">
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="text-2xl">{value}</p>
        </div>
        <div>{getStatisticIcon(type)}</div>
      </div>
      <div className="flex flex-row gap-5 w-full">
        <span
          className={`flex items-center justify-center rounded-md text-[10px] font-bold w-[26px] px-[2px] text-white ${getStatisticColor(
            prevPeriod
          )}`}
        >
          {getSign(prevPeriod) + prevPeriod}%
        </span>
        <p className="text-sm">From previous period</p>
      </div>
    </div>
  );
};
