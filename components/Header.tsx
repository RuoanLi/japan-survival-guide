import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-gray-900 hover:text-red-600 transition-colors">
          <span className="text-xl">🇯🇵</span>
          <span className="text-base">日本生存手册</span>
        </Link>
        <span className="text-xs text-gray-400 hidden sm:block">外国人在日生活指南</span>
      </div>
    </header>
  );
}
