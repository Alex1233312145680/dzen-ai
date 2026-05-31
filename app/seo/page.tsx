"use client";

import { useState } from "react";

export default function SeoPage() {
  const [product, setProduct] = useState("");
  const [seo, setSeo] = useState<any>(null);

  const generateSeo = () => {
    if (!product) return;

    setSeo({
      keywords: [
        product,
        `${product} обзор`,
        `${product} отзывы`,
        `${product} купить`,
        `${product} характеристики`,
      ],
      tags: [
        "смартфоны",
        "обзор",
        "технологии",
        product,
      ],
      description: `Подробный обзор ${product}, характеристики, преимущества и недостатки.`,
    });
  };

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">
          SEO Генератор
        </h1>

        <input
          type="text"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="Введите товар"
          className="w-full p-4 rounded-lg bg-zinc-900 border border-zinc-700 mb-4"
        />

        <button
          onClick={generateSeo}
          className="bg-blue-600 px-6 py-4 rounded-lg"
        >
          Создать SEO
        </button>

        {seo && (
          <div className="mt-8 bg-zinc-900 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">
              SEO данные
            </h2>

            <p className="mb-4">
              <strong>Описание:</strong>
              <br />
              {seo.description}
            </p>

            <p className="mb-4">
              <strong>Ключевые слова:</strong>
              <br />
              {seo.keywords.join(", ")}
            </p>

            <p>
              <strong>Теги:</strong>
              <br />
              {seo.tags.join(", ")}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}