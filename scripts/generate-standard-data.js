const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "..", "data");
const files = fs
  .readdirSync(dataDir)
  .filter((fileName) => fileName.endsWith(".json"))
  .sort();

const TOTAL_ITEMS = 100;

function toLabel(category) {
  return category
    .split("-")
    .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
    .join(" ");
}

for (const fileName of files) {
  const category = fileName.replace(/\.json$/, "");
  const label = toLabel(category);

  const records = Array.from({ length: TOTAL_ITEMS }, (_, index) => {
    const id = index + 1;

    return {
      id,
      name: `${label} Item ${id}`,
      category,
      description: `Produto ${id} da categoria ${label}`,
      price: Number((39.9 + id * 1.73).toFixed(2)),
      stock: 200 - (id % 75),
      rating: Number((3 + (id % 20) * 0.1).toFixed(1)),
      imageUrl: `https://picsum.photos/seed/${category}-${id}/600/400`
    };
  });

  fs.writeFileSync(path.join(dataDir, fileName), JSON.stringify(records, null, 2) + "\n", "utf-8");
}

console.log(`Arquivos atualizados: ${files.join(", ")}`);
