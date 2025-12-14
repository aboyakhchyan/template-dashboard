import { FaBriefcase } from "react-icons/fa";
import { FiMessageSquare } from "react-icons/fi";
import { HiMiniSquare3Stack3D } from "react-icons/hi2";
import { IoIosPricetags } from "react-icons/io";
import { LiaCocktailSolid } from "react-icons/lia";
import { LuBox } from "react-icons/lu";
import { SlBasket } from "react-icons/sl";

export const getNotificationIcon = (type: "order" | "message" | "shipped") => {
  const commonClasses = "border-2 rounded-full w-8 h-8 flex items-center justify-center";

  switch (type) {
    case "order":
      return (
        <div className={`${commonClasses} border-green-400`}>
          <SlBasket size={15} color="white" />
        </div>
      );
    case "message":
      return (
        <div className={`${commonClasses} border-orange-400`}>
          <FiMessageSquare size={15} color="white" />
        </div>
      );
    case "shipped":
      return (
        <div className={`${commonClasses} border-blue-400`}>
          <LiaCocktailSolid size={15} color="white" />
        </div>
      );
    default:
      return null;
  }
};

export const getStatisticIcon = (type: "order" | "product-sold" | "avarage-price" | "revenue") => {
  switch (type) {
    case 'order': 
        return (
          <div className="flex item-center justify-center p-4 rounded-full bg-primary-300">
            <LuBox size={25}/>
          </div>
        )
    case 'product-sold':
      return (
          <div className="flex item-center justify-center p-4 rounded-full bg-primary-300">
            <FaBriefcase size={25}/>
          </div>
        )
    case 'avarage-price':
      return (
        <div className="flex item-center justify-center p-4 rounded-full bg-primary-300">
          <IoIosPricetags size={25}/>
        </div>
      )
    case 'revenue':
      return (
        <div className="flex item-center justify-center p-4 rounded-full bg-primary-300">
          <HiMiniSquare3Stack3D size={25}/>
        </div>
      )
    default:
      return  
  }
}