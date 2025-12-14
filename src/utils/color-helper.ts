export const getStatisticColor = (prevPeriod: number) => {
  if (prevPeriod > 0) {
    return "bg-blue-400";
  } else if (prevPeriod < 0) {
    return "bg-red-400";
  } else {
    return "bg-orange-400";
  }
};

export const getTransactionColor = (status: string) => {
  switch (status) {
    case "Confirm":
      return "bg-green-400";
    case "Waiting Payment":
      return "bg-orange-400";
    case "Payment expired":
      return "bg-red-400";
    default:
      return;
  }
};

export const getOrderColor = (status: string) => {
  switch (status) {
    case "Delivered":
      return "bg-green-400";
    case "Shipped":
      return "bg-orange-400";
    case "Cancel":
      return "bg-red-400";
    default:
      return;
  }
};

export const getSign = (prevPeriod: number) => {
  if (prevPeriod > 0) {
    return "+";
  } else if (prevPeriod < 0) {
    return "";
  } else {
    return "";
  }
};
