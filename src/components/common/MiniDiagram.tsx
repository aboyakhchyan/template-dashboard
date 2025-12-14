interface IMiniDiagramProps {
  color: string;
  text: string;
}

const ratings = [4, 2, 1, 3, 5, 7, 3, 1, 4, 7, 8, 6, 7];

export const MiniDiagram: React.FC<IMiniDiagramProps> = ({ color, text }) => {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex flex-row items-end gap-1">
        {ratings &&
          ratings.map((rating, idx) => {
            const height = rating * 4;
            return <span key={idx} style={{ backgroundColor: color, width: "4px", height: `${height}px` }} />;
          })}
      </div>
      <p className="text-sm text-text-muted">{text}</p>
    </div>
  );
};
