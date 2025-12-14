import { useState, useRef, useEffect } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FaCaretRight } from "react-icons/fa";
import { cn } from "@/utils";

export type DropDownItem = {
  title: string;
  to?: string;
  icon?: ReactNode;
  children?: DropDownItem[];
};

export interface IDropDownMenuProps {
  trigger: ReactNode;
  items: DropDownItem[];
  position?: "bottom" | "right";
  triggerMode?: "click" | "hover" | "both";
  className?: string;
  variant?: "horizontal" | "vertical";
}

export interface IDropDownProps {
  trigger: ReactNode;
  children: ReactNode;
  position?: "bottom" | "right";
  triggerMode?: "click" | "hover" | "both";
  className?: string;
}

export const DropDownMenu = ({
  trigger,
  items,
  position = "bottom",
  triggerMode = "both",
  className = "",
  variant = "horizontal",
}: IDropDownMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItemIndex, setHoveredItemIndex] = useState<number | null>(null);
  const [clickedItemIndex, setClickedItemIndex] = useState<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen && triggerMode !== "hover") {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isOpen, triggerMode]);

  const handleMouseEnter = () => {
    if (triggerMode === "hover" || triggerMode === "both") {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (triggerMode === "hover" || triggerMode === "both") {
      timeoutRef.current = setTimeout(() => {
        setIsOpen(false);
        setHoveredItemIndex(null);
        setClickedItemIndex(null);
      }, 100);
    }
  };

  const handleClick = () => {
    if (triggerMode === "click" || triggerMode === "both") {
      setIsOpen(!isOpen);
    }
  };

  const handleItemClick = (item: DropDownItem, index: number) => {
    if (item.children) {
      if (variant === "vertical") {
        setClickedItemIndex(clickedItemIndex === index ? null : index);
        setHoveredItemIndex(null);
      }
    } else if (item.to) {
      setIsOpen(false);
      setClickedItemIndex(null);
      setHoveredItemIndex(null);
    }
  };

  const positionClasses = {
    bottom: "top-full left-0 mt-4",
    right: "left-full top-0",
  };

  return (
    <div
      ref={dropdownRef}
      className={`relative ${className} z-50`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div onClick={handleClick} className="cursor-pointer">
        {trigger}
      </div>

      {isOpen && (
        <div
          className={cn(
            `bg-surface-100 rounded-md shadow-lg p-2 z-50 animate-dropdown-in`,
            variant === "horizontal"
              ? `absolute ${positionClasses[position]} w-max`
              : "fixed top-[72px] left-0 right-0 w-screen max-h-[calc(100vh-72px)] overflow-y-auto"
          )}
          onMouseEnter={() => {
            if (timeoutRef.current) {
              clearTimeout(timeoutRef.current);
            }
          }}
        >
          <div
            className={cn(
              "flex flex-col py-2",
              variant === "horizontal" && items.length >= 10 && "grid grid-cols-3",
              variant === "vertical" && "w-full"
            )}
          >
            {items.map((item, index) => {
              const isSubMenuOpen = variant === "vertical" ? clickedItemIndex === index : hoveredItemIndex === index;

              return (
                <div
                  key={index}
                  className="relative"
                  onMouseEnter={() => {
                    if (item.children && variant === "horizontal") {
                      setHoveredItemIndex(index);
                    }
                  }}
                  onMouseLeave={() => {
                    if (item.children && variant === "horizontal") {
                      setHoveredItemIndex(null);
                    }
                  }}
                >
                  {item.to && !item.children ? (
                    <Link
                      to={item.to}
                      onClick={() => handleItemClick(item, index)}
                      className={cn(
                        "flex items-center justify-between px-4 py-2 text-sm text-text-muted hover:text-primary-100 hover:bg-surface-100 cursor-pointer transition-colors duration-200",
                        variant === "vertical" && "w-full"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        {item.icon && <span className="text-text-muted">{item.icon}</span>}
                        <span className="font-urbanist">{item.title}</span>
                      </div>
                    </Link>
                  ) : (
                    <div
                      onClick={() => handleItemClick(item, index)}
                      className={cn(
                        "flex items-center justify-between px-4 py-2 text-sm text-text-muted hover:text-primary-100 hover:bg-surface-100 cursor-pointer transition-colors duration-200",
                        item.children && "pr-8",
                        variant === "vertical" && "w-full"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        {item.icon && <span className="text-text-muted">{item.icon}</span>}
                        <span className="font-urbanist">{item.title}</span>
                      </div>
                      {item.children && (
                        <FaCaretRight
                          size={12}
                          className={cn(
                            "text-text-muted transition-transform duration-200",
                            isSubMenuOpen && "translate-x-1"
                          )}
                        />
                      )}
                    </div>
                  )}

                  {item.children && isSubMenuOpen && (
                    <div
                      className={cn(
                        "absolute bg-surface-200 rounded-md shadow-lg border border-surface-100 z-50 animate-dropdown-in",
                        variant === "horizontal" ? "left-full top-0 min-w-50" : "left-0 right-0 top-full mt-1 w-full"
                      )}
                      onMouseEnter={() => {
                        if (variant === "horizontal" && timeoutRef.current) {
                          clearTimeout(timeoutRef.current);
                        }
                      }}
                    >
                      <div className="py-2">
                        {item.children.map((child, childIndex) =>
                          child.to ? (
                            <Link
                              key={childIndex}
                              to={child.to}
                              onClick={() => {
                                setIsOpen(false);
                                setHoveredItemIndex(null);
                                setClickedItemIndex(null);
                              }}
                              className="flex items-center gap-2 px-4 py-2 text-sm text-text-muted hover:text-primary-100 hover:bg-surface-100 cursor-pointer transition-colors duration-200"
                            >
                              {child.icon && <span className="text-text-muted">{child.icon}</span>}
                              <span className="font-urbanist">{child.title}</span>
                            </Link>
                          ) : (
                            <div
                              key={childIndex}
                              className="flex items-center gap-2 px-4 py-2 text-sm text-text-muted hover:text-primary-100 hover:bg-surface-100 cursor-pointer transition-colors duration-200"
                            >
                              {child.icon && <span className="text-text-muted">{child.icon}</span>}
                              <span className="font-urbanist">{child.title}</span>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export const DropDown = ({
  trigger,
  children,
  position = "bottom",
  triggerMode = "both",
  className = "",
}: IDropDownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [computedPosition, setComputedPosition] = useState(position);
  const menuRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen && triggerMode !== "hover") {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, triggerMode]);

  useEffect(() => {
    if (!isOpen || !menuRef.current) return;

    const rect = menuRef.current.getBoundingClientRect();

    const overflowRight = rect.right > window.innerWidth;
    const overflowBottom = rect.bottom > window.innerHeight;

    if (position === "right" && overflowRight) {
      setComputedPosition("bottom");
      return;
    }

    if (position === "bottom" && overflowBottom) {
      setComputedPosition("right");
      return;
    }

    setComputedPosition(position);
  }, [isOpen, position]);

  const handleMouseEnter = () => {
    if (triggerMode !== "click") {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (triggerMode !== "click") {
      timeoutRef.current = setTimeout(() => setIsOpen(false), 120);
    }
  };

  const handleClick = () => {
    if (triggerMode !== "hover") {
      setIsOpen((prev) => !prev);
    }
  };

  const positionClasses = {
    bottom: "top-full right-0 mt-4",
    right: "left-full top-0",
  };

  return (
    <div
      ref={dropdownRef}
      className={`relative ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div onClick={handleClick} className="cursor-pointer">
        {trigger}
      </div>

      {isOpen && (
        <div
          ref={menuRef}
          className={cn(
            `absolute ${positionClasses[computedPosition]}`,
            "bg-surface-100 rounded-md shadow-lg z-50 animate-dropdown-in"
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
};
