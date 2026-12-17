import initSqlJs, { Database } from "sql.js";
import fs from "node:fs";
import path from "node:path";
let db: Database;
const dbFile = path.resolve("data/agrovet.sqlite");
export async function initDb() {
 const SQL = await initSqlJs();
 fs.mkdirSync(path.dirname(dbFile), {recursive:true});
 db = fs.existsSync(dbFile) ? new SQL.Database(new Uint8Array(fs.readFileSync(dbFile))) : new SQL.Database();
 db.run(`CREATE TABLE IF NOT EXISTS products (
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, price REAL NOT NULL,
 category TEXT NOT NULL, inStock INTEGER NOT NULL DEFAULT 1, description TEXT
 )`);
 const count = db.exec("SELECT COUNT(*) AS count FROM products")[0].values[0][0] as number;
 if (!count) {
  const seed = [
   ["Ветеринарный антисептик",680,"Препараты",1,"Средство для обработки кожи животных."],
   ["Витаминно-минеральная добавка",1250,"Корма и добавки",1,"Добавка для поддержания рациона КРС."],
   ["Средство от паразитов",940,"Препараты",1,"Ветеринарное средство для сельскохозяйственных животных."],
   ["Диагностика животного",2500,"Ветеринарные услуги",1,"Первичный осмотр и консультация ветеринарного специалиста."],
   ["Вакцинация КРС",1800,"Ветеринарные услуги",1,"Услуга вакцинации крупного рогатого скота."],
   ["Дезинфицирующее средство",790,"Гигиена и уход",0,"Средство для санитарной обработки помещений."]
  ];
  for (const p of seed) db.run("INSERT INTO products(name,price,category,inStock,description) VALUES(?,?,?,?,?)",p);
 }
 saveDb();
}
export function getDb(){return db;}
export function saveDb(){fs.writeFileSync(dbFile,Buffer.from(db.export()));}
