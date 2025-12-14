export interface IMainProps {
  children: React.ReactNode;
}

export const Main: React.FC<IMainProps> = ({ children }) => {
  return <main className="flex flex-col gap-5 lg:gap-15 bg-main w-full">{children}</main>;
};
