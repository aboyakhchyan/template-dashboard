import { fromISOString, getTransactionColor } from "@/utils";
import { Table, TableBody, Td, Tr } from "../ui/table";
import { CardTitle } from "./CardTitle";
import { Card } from "./Card";

const transactions = [
  {
    id: 1,
    fullName: "Herbert C. Patton",
    status: "Confirm",
    amount: 14584,
    date: "2016-05-12T00:00:00.000Z",
    picture: "https://loremfaces.net/128/id/1.jpg",
  },
  {
    id: 2,
    fullName: "Mathias N. Klausen",
    status: "Waiting Payment",
    amount: 8541,
    date: "2016-10-11T00:00:00.000Z",
    picture: "https://loremfaces.net/128/id/2.jpg",
  },
  {
    id: 3,
    fullName: "Nikolaj S. Henriksen",
    status: "Confirm",
    amount: 954,
    date: "2016-08-11T00:00:00.000Z",
    picture: "https://loremfaces.net/128/id/3.jpg",
  },
  {
    id: 4,
    fullName: "Lasse C. Overgaard",
    status: "Payment expired",
    amount: 44584,
    date: "2016-07-11T00:00:00.000Z",
    picture: "https://loremfaces.net/128/id/4.jpg",
  },
  {
    id: 5,
    fullName: "Kasper S. Jessen",
    status: "Confirm",
    amount: 8844,
    date: "2016-01-11T00:00:00.000Z",
    picture: "https://loremfaces.net/128/id/5.jpg",
  },
];

export const LatestTransactions = () => {
  return (
    <Card className="xl:w-[calc(50%-1rem)]">
      <CardTitle title="Latest Transactions" />
      <Table>
        <TableBody>
          {transactions.map((tx) => (
            <Tr key={tx.id}>
              <Td>
                <img src={tx.picture} alt={tx.fullName} className="w-10 h-10 rounded-full" />
              </Td>
              <Td>{tx.fullName}</Td>
              <Td>
                <span className={`inline-block w-2 h-2 rounded-full ${getTransactionColor(tx.status)}`} />
                <span className="ml-2">{tx.status}</span>
              </Td>
              <Td>
                ${tx.amount.toLocaleString()}
              </Td>
              <Td>
                {fromISOString(tx.date)}
              </Td>
            </Tr>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
};
