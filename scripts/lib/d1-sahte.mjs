/**
 * Worker testlerinin ortak zemini: D1 yerine node:sqlite'ı saran küçük bağdaştırıcı, GERÇEK migration
 * dosyalarının uygulanması ve worker kodunun esbuild ile paketlenip içe aktarılması.
 *
 * scripts/balim-borc-test.mjs aynı işi kendi içinde yapıyor (o dosyaya dokunulmadı); yeni testler bunu
 * buradan alır. Yalnızca UYDURMA veri girer.
 */

import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const kok = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

// esbuild wrangler'ın bağımlılığı: ayrı bir paket eklemeden onunla paketliyoruz.
const esbuild = createRequire(createRequire(join(kok, "package.json")).resolve("wrangler/package.json"))("esbuild");

/** `girdi` (depo köküne göre) paketlenir, `gecici` klasörüne yazılır ve içe aktarılır. */
export async function paketle(girdi, gecici, ad, ekSecenek = {}) {
  const cikti = join(gecici, `${ad}.mjs`);
  await esbuild.build({ entryPoints: [join(kok, girdi)], outfile: cikti, bundle: true, format: "esm", platform: "node", target: "node22", logLevel: "silent", ...ekSecenek });
  return import(pathToFileURL(cikti).href);
}

/** node:sqlite'ı D1'in (prepare/bind/first/all/run/batch) yüzeyine sarar. */
export function d1Sar(sqlite) {
  const hazirla = (sql) => {
    let degerler = [];
    const calistir = () => {
      const sorgu = sqlite.prepare(sql);
      if (/^\s*(select|with|pragma)\b/i.test(sql)) return { results: sorgu.all(...degerler).map((s) => ({ ...s })), meta: {} };
      const r = sorgu.run(...degerler);
      return { results: [], meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } };
    };
    const nesne = {
      bind: (...v) => {
        degerler = v;
        return nesne;
      },
      first: async () => calistir().results[0] ?? null,
      all: async () => calistir(),
      run: async () => calistir(),
      _calistir: calistir
    };
    return nesne;
  };
  return {
    prepare: hazirla,
    // Gerçek D1 gibi: ya hepsi ya hiçbiri.
    batch: async (sorgular) => {
      sqlite.exec("BEGIN");
      try {
        const cikti = sorgular.map((s) => s._calistir());
        sqlite.exec("COMMIT");
        return cikti;
      } catch (e) {
        sqlite.exec("ROLLBACK");
        throw e;
      }
    }
  };
}

export const migrationMetni = (klasor, ad) => readFileSync(join(kok, "migrations", klasor, ad), "utf8");

/** Bellekte yeni bir veritabanı; `dosyalar` sırayla uygulanır. */
export function veritabani(klasor, dosyalar) {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec("PRAGMA foreign_keys = ON");
  for (const d of dosyalar) sqlite.exec(migrationMetni(klasor, d));
  return { sqlite, db: d1Sar(sqlite) };
}
