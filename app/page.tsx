"use client";

import { useState } from "react";

export default function Home() {
  const [product, setProduct] = useState("");
  const [article, setArticle] = useState("");
  const [loading, setLoading] = useState(false);
  const saveArticle = async () => {
  if (!article) return;

  await fetch("/api/articles", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      product,
      article,
    }),
  });

  alert("Статья сохранена");
};

  const generateArticle = async () => {
  if (!product) return;

  try {
    setLoading(true);

    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product,
      }),
    });

    const data = await response.json();

    setArticle(data.article);
  } catch (error) {
    console.error(error);
    setArticle("Ошибка генерации статьи");
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">
          DzenAI
        </h1>

        <p className="text-zinc-400 mb-8">
          Генератор статей для авторов Дзена
        </p>

        <div className="space-y-4">
          <input
            type="text"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="Введите товар, например POCO X7"
            className="w-full p-4 rounded-lg bg-zinc-900 border border-zinc-700"
          />

          <button
  onClick={generateArticle}
  disabled={loading}
  className="bg-blue-600 px-6 py-4 rounded-lg hover:bg-blue-500 disabled:opacity-50"
>
  {loading ? "Генерация..." : "Создать статью"}
</button>
<button
  onClick={saveArticle}
  className="bg-green-600 px-6 py-4 rounded-lg hover:bg-green-500 ml-4"
>
  Сохранить статью
</button>
        </div>

        <div className="mt-10 p-6 bg-zinc-900 rounded-lg whitespace-pre-wrap">
          {article || "Здесь будет отображаться готовая статья..."}
        </div>
      </div>
    </main>
  );
}