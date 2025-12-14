export interface IDashboardContentProps {
  children: React.ReactNode;
}

export const DashboardContent: React.FC<IDashboardContentProps> = ({ children }) => {
  return <div className="flex flex-col gap-5 w-full px-6 lg:px-28 pb-5">{children}</div>;
};
