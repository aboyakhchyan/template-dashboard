import { FaAngleRight } from "react-icons/fa";

interface IBreadcrumbsProps {
  items: { id: number; label: string; href: string }[];
}

export const Breadcrumbs: React.FC<IBreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 text-sm">
        {items.map((item, index) => (
          <li key={item.id} className="flex items-center">
            {index === 0 ? null : <FaAngleRight size={15} className="text-text-muted" />}
            <a
              href={item.href}
              className={` ${
                index === items.length - 1 ? "font-semibold text-text-muted ml-2" : "text-white hover:text-text-muted"
              }`}
              aria-current={index === items.length - 1 ? "page" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};
