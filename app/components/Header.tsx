import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950">
      <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold"
        >
          DzenAI
        </Link>

        <nav className="flex gap-6">
          <Link href="/">Главная</Link>

          <Link href="/my-articles">
            Мои статьи
          </Link>

          <Link href="/titles">
            Заголовки
          </Link>

          <Link href="/analytics">
            Аналитика
          </Link>
          <Link href="/outline">
  Структура
</Link>
        </nav>
      </div>
    </header>
  );
}