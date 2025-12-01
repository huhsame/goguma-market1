import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* 로고 */}
        <Link 
          href="/" 
          className="flex items-center gap-2 text-xl font-bold text-gray-900 transition-colors hover:text-orange-600 dark:text-white dark:hover:text-orange-500 sm:text-2xl"
        >
          <span className="text-2xl sm:text-3xl">🍠</span>
          <span>고구마마켓</span>
        </Link>

        {/* 버튼 그룹 */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/login"
            className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 sm:px-4"
          >
            로그인
          </Link>
          <Link
            href="/signup"
            className="rounded-lg bg-orange-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-orange-700 sm:px-4"
          >
            회원가입
          </Link>
        </div>
      </div>
    </header>
  );
}

