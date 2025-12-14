import { IoMdNotificationsOutline } from "react-icons/io";
import { DropDown } from "../ui";
import { FaArrowRight } from "react-icons/fa";
import { getNotificationIcon } from "@/utils";

export const notifications = [
  {
    id: 1,
    title: "Your order is placed",
    text: "If several languages coalesce the grammar",
    type: "order",
  },
  {
    id: 2,
    title: "New Message received",
    text: "You have 87 unread messages",
    type: "message",
  },
  {
    id: 3,
    title: "Your item is shipped",
    text: "It is a long established fact that a reader will",
    type: "shipped",
  },
  {
    id: 4,
    title: "Your order is placed",
    text: "Dummy text of the printing and typesetting industry",
    type: "order",
  },
];

export const Notification = () => {
  return (
    <DropDown
      trigger={
        <div className="relative cursor-pointer">
          <IoMdNotificationsOutline size={25} className="text-white" />
          <span className="absolute top-0 right-0 translate-x-1 -translate-y-1/3 rounded-full bg-amber-600 text-xs text-white w-4 h-4 flex items-center justify-center">
            3
          </span>
        </div>
      }
      triggerMode="click"
    >
      <div className="flex flex-col items-center min-w-[300px] bg-surface-100 rounded-md shadow-lg">
        <div className="w-full p-4 border-b border-surface-200">
          <h3 className="text-white text-md font-semibold">Уведомления (258)</h3>
        </div>

        <div className="w-full max-h-[250px] overflow-y-auto" style={{ scrollbarWidth: "none" }}>
          {notifications.map((notify) => (
            <div
              key={notify.id}
              className="flex flex-row items-start gap-3 px-4 py-3 hover:bg-surface-200 cursor-pointer transition-colors duration-200"
            >
              {getNotificationIcon(notify.type as "order" | "message" | "shipped")}

              <div className="flex flex-col gap-0.5 font-urbanist flex-1">
                <h3 className="text-white text-sm font-semibold">{notify.title}</h3>
                <p className="text-text-muted text-xs">{notify.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-row gap-2 items-center justify-center p-3 border-t border-surface-200 cursor-pointer select-none">
          <div className="flex items-center justify-center bg-primary-100 rounded-full w-4 h-4">
            <FaArrowRight size={10} className="text-surface-100" />
          </div>
          <p className="text-primary-100 text-sm font-urbanist">Посмотреть Все</p>
        </div>
      </div>
    </DropDown>
  );
};
