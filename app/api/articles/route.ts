import fs from "fs/promises";
import path from "path";

const filePath = path.join(
  process.cwd(),
  "data",
  "articles.json"
);

export async function GET() {
  const content = await fs.readFile(filePath, "utf8");

  return Response.json(JSON.parse(content));
}

export async function POST(req: Request) {
  const article = await req.json();

  const content = await fs.readFile(filePath, "utf8");

  const articles = JSON.parse(content);

  articles.unshift({
    id: Date.now(),
    createdAt: new Date().toISOString(),
    ...article,
  });

  await fs.writeFile(
    filePath,
    JSON.stringify(articles, null, 2)
  );

  return Response.json({
    success: true,
  });
}