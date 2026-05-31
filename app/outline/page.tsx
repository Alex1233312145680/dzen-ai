"use client";

import { useState } from "react";

export default function OutlinePage() {
  const [product, setProduct] = useState("");
  const [outline, setOutline] = useState<string[]>([]);

  const generateOutline = () => {
    if (!product) return;

    setOutline([
      `Что представляет собой ${product}`,
      "Дизайн и качество сборки",
      "Экран",
      "Производительность",
      "Камеры",
      "Автономность",
      "Плюсы устройства",
      "Недостатки устройства",
      `Стоит ли покупать ${product}`,
      "Итоговые выводы",
    ]);
  };

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">
          Структура статьи
        </h1>

        <p className="text-zinc-400 mb-8">
          Создание плана статьи для Дзена
        </p>

        <input
          type="text"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="Введите название смартфона"
          className="w-full p-4 rounded-lg bg-zinc-900 border border-zinc-700 mb-4"
        />

        <button
          onClick={generateOutline}
          className="bg-blue-600 px-6 py-4 rounded-lg"
        >
          Создать структуру
        </button>

        <div className="mt-8">
          {outline.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 p-4 rounded-lg mb-3"
            >
              {index + 1}. {item}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}