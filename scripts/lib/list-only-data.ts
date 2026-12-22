import { readFileSync } from "node:fs";
import ts from "typescript";
import type { Plugin } from "vite";

/**
 * `import … from "@/data/blogData?list"` — the same module without the article
 * bodies.
 *
 * The SEO component and the homepage's three blog cards need titles, dates and
 * excerpts, but importing the data file pulled every word of 50 posts and the
 * case studies into the JavaScript the homepage downloads: 366 of 643 KB
 * (measured 2026-12-22). On a phone that competed with the hero image.
 *
 * Done at build time rather than by splitting the files, because a dozen
 * scripts in scripts/ read blogData.ts as text and expect each post in one
 * piece. The authored files are untouched; `src/data/list-only.d.ts` types the
 * result so that reading a dropped field is a type error.
 */
const RULES: Record<string, { variable: string; drops: (key: string) => boolean }> = {
  "blogData.ts": {
    variable: "postsInFileOrder",
    drops: (key) => key === "content",
  },
  "structuredCaseStudies.ts": {
    variable: "structuredCaseStudies",
    drops: (key) => !["id", "title", "description", "tags", "seoData", "sections"].includes(key),
  },
};

const EMPTY: Record<string, string> = { sections: "[]" };

export function toListOnly(source: string, file: string): string {
  const rule = RULES[file];
  if (!rule) throw new Error(`?list has no rule for ${file}`);

  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  const edits: { start: number; end: number; text: string }[] = [];

  const trim = (entry: ts.Expression) => {
    if (!ts.isObjectLiteralExpression(entry)) return;
    for (const prop of entry.properties) {
      const key = prop.name?.getText(ast).replace(/['"]/g, "") ?? "";
      if (key in EMPTY && ts.isPropertyAssignment(prop)) {
        edits.push({ start: prop.initializer.getStart(ast), end: prop.initializer.end, text: EMPTY[key] });
      } else if (rule.drops(key)) {
        // The trailing comma stays behind, so take it with the property.
        const comma = source.slice(prop.end).match(/^\s*,/)?.[0].length ?? 0;
        edits.push({ start: prop.getStart(ast), end: prop.end + comma, text: "" });
      }
    }
  };

  for (const statement of ast.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (declaration.name.getText(ast) !== rule.variable || !declaration.initializer) continue;
      const value = declaration.initializer;
      if (ts.isArrayLiteralExpression(value)) value.elements.forEach(trim);
      if (ts.isObjectLiteralExpression(value)) {
        value.properties.forEach((p) => ts.isPropertyAssignment(p) && trim(p.initializer));
      }
    }
  }

  // A renamed variable or field must stop the build, not quietly put the
  // bodies back.
  if (edits.length === 0) throw new Error(`?list removed nothing from ${file}`);

  return edits
    .sort((a, b) => b.start - a.start)
    .reduce((out, e) => out.slice(0, e.start) + e.text + out.slice(e.end), source);
}

export function listOnlyData(): Plugin {
  return {
    name: "list-only-data",
    enforce: "pre",
    load(id) {
      const [path, query] = id.split("?");
      if (query !== "list") return null;
      this.addWatchFile(path);
      return toListOnly(readFileSync(path, "utf8"), path.split("/").pop() ?? "");
    },
  };
}
