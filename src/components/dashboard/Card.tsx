import { cn } from "@/utils";

interface ICardProps {
  children: React.ReactNode;
  className: string;
}

export const Card: React.FC<ICardProps> = ({ children, className, ...props }) => {
  return (
    <div
      className={cn("flex flex-col items-center gap-4 w-full h-max bg-surface-100 rounded-md p-4 overflow-hidden font-urbanist", className)}
      {...props}
    >
      {children}
    </div>
  );
};
