import ProfilePictureIcon from "@/assets/icons/profile-picture.jpg";
import { DropDown, SearchInput } from "../ui";
import { FaPowerOff, FaSearch, FaWallet } from "react-icons/fa";
import { IoIosSettings, IoMdSettings, IoMdUnlock } from "react-icons/io";
import { MdFullscreen } from "react-icons/md";
import { LanguageSwitcher } from "./LanguageSwithcer";
import { Notification } from "./Notification";
import { Link } from "react-router-dom";
import { cn } from "@/utils";
import { CgProfile } from "react-icons/cg";

const profileItems = [
  {
    id: 1,
    title: "Профил",
    icon: <CgProfile size={15} className="text-text-muted" />,
    to: "/profile",
  },
  {
    id: 2,
    title: "Мой бумажник",
    icon: <FaWallet size={15} className="text-text-muted" />,
    to: "/my-wallet",
  },
  {
    id: 3,
    title: "Настройки",
    icon: <IoIosSettings size={15} className="text-text-muted" />,
    to: "/settings",
  },
  {
    id: 4,
    title: "Экран блокировки",
    icon: <IoMdUnlock size={15} className="text-text-muted" />,
    to: "/lock-screen",
  },
];

export const NavBar = () => {
  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };
  return (
    <nav className="flex flex-row items-center gap-5">
      <div className="cursor-pointer">
        <SearchInput className="hidden lg:block" placeholder="Search..." />
        <DropDown triggerMode="click" trigger={<FaSearch className="block lg:hidden" size={15} color="white" />}>
          <div className="p-2">
            <input
              type="text"
              className="outline-none p-2  placeholder:text-xs  placeholder:font-urbanist placeholder:text-primary-200 text-white font-urbanist"
              placeholder="Поиск..."
            />
          </div>
        </DropDown>
      </div>
      <LanguageSwitcher />
      <div className="cursor-pointer hidden lg:block" onClick={handleFullscreen}>
        <MdFullscreen size={25} color="white" />
      </div>
      <Notification />
      <DropDown
        triggerMode="click"
        trigger={
          <div className="w-10 h-10 rounded-full overflow-hidden cursor-pointer">
            <img src={ProfilePictureIcon} alt="Proile picture" />
          </div>
        }
      >
        <div className="flex flex-col gap-3 py-2 min-w-[170px]">
          <div className="flex flex-col">
            {profileItems.map((item) => (
              <Link
                to={item.to}
                key={item.id}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 text-xs text-text-muted cursor-pointer transition-colors duration-200 hover:bg-surface-200"
                )}
              >
                <span>{item.icon}</span>
                <span className="font-urbanist">{item.title}</span>
              </Link>
            ))}
          </div>
          <Link
            to={"/logout"}
            className={cn(
              "flex items-center gap-2 px-4 py-2 text-xs text-text-muted cursor-pointer transition-colors duration-200 hover:bg-surface-200"
            )}
          >
            <span>{<FaPowerOff size={12} />}</span>
            <span className="font-urbanist text-red-600">Выйти</span>
          </Link>
        </div>
      </DropDown>
      <div className="cursor-pointer">
        <IoMdSettings size={25} className="spin-slow" color="white" />
      </div>
    </nav>
  );
};
