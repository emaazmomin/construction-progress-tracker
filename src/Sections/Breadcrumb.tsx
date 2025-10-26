import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
  items: string[];
}

export default function Breadcrumb ({ items }: BreadcrumbProps){
  return (
    <nav className="text-sm text-gray-500 flex flex-wrap mx-2 mb-5 items-center space-x-1" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-1">
          {/* Optional icon for first item */}
          {index === 0 && <span className="text-gray-400 cursor-pointer">☰</span>}

          <span className="hover:text-gray-700 cursor-pointer">{item}</span>

          {/* Separator, skip after last item */}
          {index < items.length - 1 && (
            <ChevronRight className="w-4 h-4 text-gray-400" />
          )}
        </div>
      ))}
    </nav>
  );
};

