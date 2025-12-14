import { Link } from "react-router-dom";
import { Breadcrumbs, MiniDiagram } from "../common";
import { navList } from "@/data/navigation";
import { DropDownMenu, type DropDownItem } from "../ui";

export const DashboardHeader = () => {
  const breadcrumbItems = [
    { id: 1, label: "Lexa", href: "/" },
    { id: 2, label: "Dashboard", href: "/dashboard" },
  ];

  return (
    <div className="relative flex flex-col w-full  px-6 lg:px-28 bg-surface-100">
      <div className="flex items-center justify-between w-full h-20 font-urbanist">
        <div className="flex flex-col justify-start">
          <h2 className="text-white text-lg">Dashboard</h2>
          <Breadcrumbs items={breadcrumbItems} />
        </div>
        <div className="flex flex-row gap-10">
          <MiniDiagram color="#29BBE3" text="Item Sold 1230" />
          <MiniDiagram color="#7A6FBE" text="Balance $ 2,317" />
        </div>
      </div>
      <div className="flex flex-row gap-4 bg-surface-200 w-full h-max translate-y-10 p-4 rounded-md max-lg:hidden">
        {navList.map((item, idx) => {
          if (item.children) {
            const dropDownItems: DropDownItem[] = item.children.map((child) => ({
              title: child.title,
              to: child.to,
              children: child.children?.map((subChild) => ({
                title: subChild.title,
                to: subChild.to,
              })),
            }));

            return (
              <DropDownMenu
                key={idx}
                trigger={
                  <div className="group flex flex-col gap-2 items-center px-4">
                    {item.icon}
                    <p className="text-sm font-urbanist text-text-muted group-hover:text-primary-100 duration-300">
                      {item.title}
                    </p>
                  </div>
                }
                items={dropDownItems}
                position="bottom"
                triggerMode="both"
              />
            );
          }

          return item.to ? (
            <Link key={idx} to={item.to} className="group flex flex-col gap-2 items-center px-4 cursor-pointer">
              {item.icon}
              <p className="text-sm font-urbanist text-text-muted group-hover:text-primary-100 duration-300">
                {item.title}
              </p>
            </Link>
          ) : (
            <div key={idx} className="group flex flex-col gap-2 items-center px-4 cursor-pointer">
              {item.icon}
              <p className="text-sm font-urbanist text-text-muted group-hover:text-primary-100 duration-300">
                {item.title}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
