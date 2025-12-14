export interface IStatisticItem {
    id: number;
    title: string;
    value: string;
    type: "order" | "product-sold" | "avarage-price" | "revenue";
    prevPeriod: number;
}