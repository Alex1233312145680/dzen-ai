import fs from "fs/promises";
import path from "path";

export default async function MyArticlesPage() {
  const filePath = path.join(
    process.cwd(),
    "data",
    "articles.json"
  );

  const content = await fs.readFile(
    filePath,
    "utf8"
  );

  const articles = JSON.parse(content);

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold mb-8">
          Мои статьи
        </h1>

        {articles.length === 0 ? (
          <p className="text-zinc-400">
            Пока нет сохранённых статей
          </p>
        ) : (
          <div className="space-y-6">
            {articles.map((article: any) => (
              <div
                key={article.id}
                className="bg-zinc-900 p-6 rounded-lg"
              >
                <h2 className="text-2xl font-bold mb-2">
                  {article.product}
                </h2>

                <p className="text-zinc-500 mb-4">
                  {new Date(
                    article.createdAt
                  ).toLocaleString()}
                </p>

                <div className="whitespace-pre-wrap">
                  {article.article}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}