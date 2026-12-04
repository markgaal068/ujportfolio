import fs from "fs";
import path from "path";

// Tantárgyi anyagok beolvasása a public/anyagok/<slug>/ mappából (build időben).
//
//   public/anyagok/<slug>/fajl.pdf                  -> "Általános" szekció
//   public/anyagok/<slug>/01-eloadasok/fajl.pdf     -> "Előadások" szekció
//
// A mappa- és fájlnevek elején lévő számozás (pl. "01-", "02_") csak a sorrendet adja,
// a megjelenített névből lekerül. A "-" és "_" szóközzé alakul.

const MATERIALS_ROOT = path.join(process.cwd(), "public", "anyagok");

const collator = new Intl.Collator("hu", { numeric: true, sensitivity: "base" });

const prettify = (raw) => {
    const name = raw.replace(/^\d+[\s._-]+/, "").replace(/[_-]+/g, " ").trim();
    return name.charAt(0).toUpperCase() + name.slice(1);
};

const isVisible = (entry) => !entry.name.startsWith(".");

const toFile = (slug, dirParts, entry) => {
    const fullPath = path.join(MATERIALS_ROOT, slug, ...dirParts, entry.name);
    const ext = path.extname(entry.name).slice(1).toLowerCase();
    return {
        name: prettify(path.basename(entry.name, path.extname(entry.name))),
        ext,
        size: fs.statSync(fullPath).size,
        href: "/" + ["anyagok", slug, ...dirParts, entry.name].map(encodeURIComponent).join("/"),
    };
};

const readDir = (dir) => {
    if (!fs.existsSync(dir)) return [];
    return fs
        .readdirSync(dir, { withFileTypes: true })
        .filter(isVisible)
        .sort((a, b) => collator.compare(a.name, b.name));
};

export const getMaterials = (slug) => {
    const entries = readDir(path.join(MATERIALS_ROOT, slug));
    const sections = [];

    const looseFiles = entries.filter((e) => e.isFile()).map((e) => toFile(slug, [], e));
    if (looseFiles.length) sections.push({ title: "Általános", files: looseFiles });

    for (const dir of entries.filter((e) => e.isDirectory())) {
        const files = readDir(path.join(MATERIALS_ROOT, slug, dir.name))
            .filter((e) => e.isFile())
            .map((e) => toFile(slug, [dir.name], e));
        if (files.length) sections.push({ title: prettify(dir.name), files });
    }

    return sections;
};

export const countMaterials = (slug) =>
    getMaterials(slug).reduce((sum, section) => sum + section.files.length, 0);

export const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`;
};
