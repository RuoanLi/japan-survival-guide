import { notFound } from "next/navigation";
import Link from "next/link";
import { categories, getCategoryById } from "@/data/categories";
import GuideSection from "@/components/GuideSection";

export async function generateStaticParams() {
  return categories
    .filter((c) => c.sections.length > 0)
    .map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = getCategoryById(id);
  if (!category) return {};
  return {
    title: `${category.title} | 日本生存手册`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = getCategoryById(id);

  if (!category || category.sections.length === 0) {
    notFound();
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link href="/" className="hover:text-red-600 transition-colors">首页</Link>
        <span>/</span>
        <span className={category.colorClass}>{category.title}</span>
      </div>

      {/* Page Header */}
      <div className={`rounded-xl border p-5 mb-6 ${category.bgClass}`}>
        <div className="flex items-center gap-3">
          <span className="text-4xl">{category.icon}</span>
          <div>
            <h1 className={`text-xl font-bold ${category.colorClass}`}>{category.title}</h1>
            <p className="text-gray-500 text-sm">{category.subtitle}</p>
          </div>
        </div>
        <p className="text-gray-600 text-sm mt-3 leading-relaxed">{category.description}</p>
      </div>

      {/* Table of Contents */}
      {category.sections.length > 1 && (
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <h2 className="font-semibold text-gray-700 text-sm mb-2">本页目录</h2>
          <ol className="space-y-1">
            {category.sections.map((section, i) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-sm text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-2"
                >
                  <span className="text-gray-400 text-xs">{i + 1}.</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Sections */}
      <div className="space-y-4">
        {category.sections.map((section) => (
          <div id={section.id} key={section.id}>
            <GuideSection section={section} />
          </div>
        ))}
      </div>

      {/* Back button */}
      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 transition-colors"
        >
          ← 返回首页
        </Link>
      </div>
    </div>
  );
}
