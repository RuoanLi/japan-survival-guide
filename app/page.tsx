import { categories } from "@/data/categories";
import CategoryCard from "@/components/CategoryCard";

export default function HomePage() {
  const completedCount = categories.filter((c) => c.sections.length > 0).length;

  return (
    <div>
      {/* Hero */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">🇯🇵</span>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">日本生存手册</h1>
            <p className="text-gray-500 text-sm">外国人在日长期居留完整指南</p>
          </div>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed">
          专为在日本长期居留的外国人整理，涵盖从入境手续到日常生活的各个方面。
          内容持续更新，帮助你在日本生活少走弯路。
        </p>
        <div className="flex gap-4 mt-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
            {completedCount} 个模块已完成
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-gray-300 inline-block"></span>
            {categories.length - completedCount} 个即将上线
          </span>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
        <h2 className="font-bold text-red-700 text-sm mb-2">🚨 入境后14天内必须办理</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {[
            { label: "住民票登録", desc: "到居住地役所登记住址" },
            { label: "国民健康保険", desc: "加入医疗保险" },
            { label: "マイナンバー", desc: "等待个人编号通知卡" },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-lg px-3 py-2">
              <p className="font-semibold text-red-600 text-sm">{item.label}</p>
              <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Category Grid */}
      <h2 className="font-bold text-gray-700 text-sm mb-3 uppercase tracking-wide">所有模块</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
