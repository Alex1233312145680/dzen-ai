"use client";

import { useState } from "react";

export default function AnalyticsPage() {
  const [product, setProduct] = useState("");
  const [result, setResult] = useState<any>(null);

  const analyze = () => {
    if (!product) return;

    const score = Math.floor(Math.random() * 30) + 70;

    setResult({
      score,
      competition:
        score > 85
          ? "Средняя"
          : "Высокая",
      potential:
        score > 85
          ? "Очень высокий"
          : "Высокий",
    });
  };

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">
          Аналитика темы
        </h1>

        <p className="text-zinc-400 mb-8">
          Оценка потенциала статьи
        </p>

        <input
          type="text"
          value={product}
          onChange={(e) =>
            setProduct(e.target.value)
          }
          placeholder="Например POCO X7"
          className="w-full p-4 rounded-lg bg-zinc-900 border border-zinc-700 mb-4"
        />

        <button
          onClick={analyze}
          className="bg-blue-600 px-6 py-4 rounded-lg"
        >
          Проанализировать
        </button>

        {result && (
          <div className="mt-8 bg-zinc-900 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">
              Результат
            </h2>

            <p>
              Потенциал темы: {result.potential}
            </p>

            <p>
              Конкуренция: {result.competition}
            </p>

            <p>
              Оценка успеха: {result.score}/100
            </p>
          </div>
        )}
      </div>
    </main>
  );
}