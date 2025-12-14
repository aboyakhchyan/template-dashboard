import { cn } from "@/utils";
import { FaSearch } from "react-icons/fa";
import React from "react";

interface ISearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const SearchInput: React.FC<ISearchInputProps> = ({ className, ...props }) => {
  return (
    <div className={cn("relative w-78", className)}>
      <input
        className={cn(
          "w-full h-10  p-5 bg-primary-300 rounded-3xl outline-none placeholder:text-xs  placeholder:font-urbanist placeholder:text-primary-200 text-white font-urbanist"
        )}
        {...props}
      />
      <FaSearch className="absolute top-1/2 right-4 -translate-y-1/2 text-white" size={15} />
    </div>
  );
};
