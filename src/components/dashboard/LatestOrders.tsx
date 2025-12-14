import { Card } from "./Card";
import { CardTitle } from "./CardTitle";
import { Table, TableBody, Td, Tr } from "../ui/table";
import { fromISOString, getOrderColor } from "@/utils";

const orders = [
  {
    id: "#12354781",
    fullName: "Riverston Glass Chair",
    status: "Delivered",
    amount: 185,
    date: "2016-05-12T00:00:00.000Z",
    picture: "https://randomuser.me/api/portraits/men/11.jpg",
  },
  {
    id: "#52140300",
    fullName: "Shine Company Catalina",
    status: "Delivered",
    amount: 1024,
    date: "2016-10-11T00:00:00.000Z",
    picture: "https://randomuser.me/api/portraits/women/21.jpg",
  },
  {
    id: "#96254137",
    fullName: "Trex Outdoor Furniture Cape",
    status: "Cancel",
    amount: 657,
    date: "2016-08-11T00:00:00.000Z",
    picture: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: "#12365474",
    fullName: "Oasis Bathroom Teak Corner",
    status: "Shipped",
    amount: 8451,
    date: "2016-07-11T00:00:00.000Z",
    picture: "https://randomuser.me/api/portraits/women/42.jpg",
  },
  {
    id: "#85214796",
    fullName: "BeoPlay Speaker",
    status: "Delivered",
    amount: 584,
    date: "2016-01-11T00:00:00.000Z",
    picture: "https://randomuser.me/api/portraits/men/53.jpg",
  },
];

export const LatestOrders = () => {
  return (
    <Card className="xl:w-[calc(50%-1rem)] p-4">
      <CardTitle title="Latest Orders" />

      <Table>
        <TableBody>
          {orders.map((order) => (
            <Tr key={order.id}>
              <Td>
                <img src={order.picture} alt={order.fullName} className="w-10 h-10 rounded-full" />
              </Td>
              <Td>{order.fullName}</Td>
              <Td>
                <span className={`${getOrderColor(order.status)} text-xs font-bold text-white rounded-2xl p-1`}>{order.status}</span>
              </Td>
              <Td>
                ${order.amount.toLocaleString()}
                
              </Td>
              <Td>
                {fromISOString(order.date)}
               
              </Td>
            </Tr>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
};
