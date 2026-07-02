import Link from "next/link";
import { Category } from "@/data/types";

interface Props {
  category: Category;
}

export default function CategoryCard({ category }: Props) {
  const hasContent = category.sections.length > 0;

  return (
    <Link
      href={hasContent ? `/category/${category.id}` : "#"}
      className={`block rounded-xl border p-5 transition-all duration-200 ${
        hasContent
          ? "hover:shadow-md hover:-translate-y-0.5 cursor-pointer " + category.bgClass
          : "bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed"
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="text-3xl">{category.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className={`font-bold text-base ${hasContent ? category.colorClass : "text-gray-500"}`}>
              {category.title}
            </h3>
            {!hasContent && (
              <span className="text-xs bg-gray-200 text-gray-500 px-2 py-0.5 rounded-full">即将上线</span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-0.5">{category.subtitle}</p>
          <p className="text-sm text-gray-600 mt-2 leading-relaxed">{category.description}</p>
        </div>
      </div>
    </Link>
  );
}
