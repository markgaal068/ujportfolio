// Oktatott tantárgyak. Minden tantárgy anyagai a public/anyagok/<slug>/ mappába kerülnek,
// az oldal automatikusan listázza őket (lásd lib/materials.js).

export const institution = {
    name: "Széchenyi István Egyetem",
    department: "Informatika Tanszék",
};

export const themes = [
    {
        num: "01",
        icon: "chip",
        title: "Számítógépes rendszerek",
        description: "A hardvertől a hálózatig: hogyan működik a gép és hogyan kommunikál.",
        courses: [
            { slug: "szamitogep-architekturak", name: "Számítógép architektúrák", en: "Computer architectures", langs: ["HU", "EN"] },
            { slug: "operacios-rendszerek", name: "Operációs rendszerek", langs: ["HU"] },
            { slug: "szamitogep-halozatok", name: "Számítógép hálózatok", langs: ["HU"] },
        ],
    },
    {
        num: "02",
        icon: "python",
        title: "Programozás és szoftverfejlesztés",
        description: "Kódolás alapjaitól a professzionális fejlesztői eszköztárig.",
        courses: [
            { slug: "python-programozas", name: "Python programozás", en: "Python programming", langs: ["HU", "EN"] },
            { slug: "modern-szoftverfejlesztesi-eszkozok", name: "Modern szoftverfejlesztési eszközök", langs: ["HU"] },
        ],
    },
    {
        num: "03",
        icon: "laptop",
        title: "Digitális alapok és web",
        description: "Biztos számítógépes alapok és tartalomkezelés a weben.",
        courses: [
            { slug: "introduction-to-the-use-of-computers", name: "Introduction to the use of computers", langs: ["EN"] },
            { slug: "tartalomkezelo-rendszerek", name: "Tartalomkezelő rendszerek", langs: ["HU"] },
        ],
    },
    {
        num: "04",
        icon: "chart",
        title: "Üzleti informatika",
        description: "Adatokból döntések, informatikai fejlesztésekből megtérülés.",
        courses: [
            { slug: "uzleti-intelligencia", name: "Üzleti intelligencia", langs: ["HU"] },
            { slug: "it-beruhazasok-megterulese-2", name: "IT-beruházások megtérülése II.", langs: ["HU"] },
        ],
    },
];

export const allCourses = themes.flatMap((theme) =>
    theme.courses.map((course) => ({ ...course, theme: theme.title, themeNum: theme.num }))
);

export const getCourse = (slug) => allCourses.find((course) => course.slug === slug);
