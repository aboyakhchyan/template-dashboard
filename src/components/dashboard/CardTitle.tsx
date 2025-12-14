interface ICardTitleProps {
  title: string;
}

export const CardTitle: React.FC<ICardTitleProps> = ({ title }) => {
  return <h3 className="text-lg text-start w-full font-bold text-text-muted mb-2">{title}</h3>;
};
