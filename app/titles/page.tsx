"use client";

import { useState } from "react";

export default function TitlesPage() {
  const [product, setProduct] = useState("");
  const [titles, setTitles] = useState<string[]>([]);

  const generateTitles = () => {
    if (!product) return;

    setTitles([
      `${product}: стоит ли покупать в 2026 году?`,
      `${product} или конкурент: что выбрать?`,
      `7 причин купить ${product}`,
      `Главные плюсы и минусы ${product}`,
      `${product} спустя месяц использования`,
      `Честный обзор ${product}`,
      `${product}: лучший выбор за свои деньги?`,
      `Что скрывают продавцы о ${product}`,
      `${product} против популярных конкурентов`,
      `Стоит ли менять старый смартфон на ${product}?`,
    ]);
  };

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">
          Генератор заголовков
        </h1>

        <p className="text-zinc-400 mb-8">
          Создавайте идеи для статей Дзена
        </p>

        <input
          type="text"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="Введите название смартфона"
          className="w-full p-4 rounded-lg bg-zinc-900 border border-zinc-700 mb-4"
        />

        <button
          onClick={generateTitles}
          className="bg-blue-600 px-6 py-4 rounded-lg"
        >
          Создать заголовки
        </button>

        <div className="mt-8 space-y-3">
          {titles.map((title, index) => (
            <div
              key={index}
              className="bg-zinc-900 p-4 rounded-lg"
            >
              {title}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}