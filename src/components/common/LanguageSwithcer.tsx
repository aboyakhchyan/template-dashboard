import { useState } from "react";
import type { ILanguage } from "@/types";
import { DropDown } from "../ui/DropDown";
import { IoIosArrowDown } from "react-icons/io";
import { cn } from "@/utils";
import { languages } from "@/data/languages";

export const LanguageSwitcher = () => {
  const [currentLang, setCurrentLang] = useState<ILanguage>(languages[4]);

  return (
    <DropDown
      trigger={
        <div className="flex items-center gap-2 px-3 py-2">
          <span>{currentLang.flag}</span>
          <span className="text-sm text-white font-urbanist">{currentLang.title}</span>
          <IoIosArrowDown size={15} className="text-white" />
        </div>
      }
      triggerMode="click"
    >
      <div className="py-2">
        {languages.map((lang) => (
          <div
            key={lang.id}
            onClick={() => setCurrentLang(lang)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 text-sm text-text-muted cursor-pointer transition-colors duration-200 hover:bg-surface-200",
              currentLang.code === lang.code && "bg-surface-200"
            )}
          >
            <span>{lang.flag}</span>
            <span className="font-urbanist">{lang.title}</span>
          </div>
        ))}
      </div>
    </DropDown>
  );
};
