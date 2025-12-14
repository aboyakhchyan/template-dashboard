import LexaIcon from "@/assets/icons/lexa.png";
import { IoReorderThreeOutline } from "react-icons/io5";
import { DropDownMenu, type DropDownItem } from "../ui/DropDown";
import { navList } from "@/data/navigation";
import { NavBar } from "./NavBar";

export const Header = () => {
  const convertNavItemsToDropDownItems = (items: typeof navList): DropDownItem[] => {
    return items.map((item) => ({
      title: item.title,
      to: item.to,
      icon: item.icon,
      children: item.children?.map((child) => ({
        title: child.title,
        to: child.to,
        children: child.children?.map((subChild) => ({
          title: subChild.title,
          to: subChild.to,
        })),
      })),
    }));
  };

  const mobileMenuItems = convertNavItemsToDropDownItems(navList);

  return (
    <header className="relative flex justify-between items-center w-full h-18 bg-primary-100 px-6 lg:px-28">
      <div className="flex items-center space-x-2 max-lg:gap-5">
        <img src={LexaIcon} alt="Lexa icon" className="h-6 w-6 cursor-pointer" />

        <DropDownMenu
          trigger={<IoReorderThreeOutline size={30} className="text-white block lg:hidden cursor-pointer" />}
          items={mobileMenuItems}
          position="bottom"
          triggerMode="click"
          variant="vertical"
          className="block lg:hidden"
        />

        <h1 className="text-2xl font-medium text-white hidden lg:block cursor-pointer">Lexa</h1>
      </div>
      <NavBar />
    </header>
  );
};
