import Link from "next/link";
import { notFound } from "next/navigation";
import { BsArrowLeft, BsDownload } from "react-icons/bs";
import {
    FaFilePdf,
    FaFilePowerpoint,
    FaFileWord,
    FaFileExcel,
    FaFileArchive,
    FaFileCode,
    FaFileImage,
    FaFileVideo,
    FaFileAlt,
    FaFolderOpen,
} from "react-icons/fa";
import { allCourses, getCourse, institution } from "@/lib/courses";
import { getMaterials, formatSize } from "@/lib/materials";

export const dynamicParams = false;

export const generateStaticParams = () => allCourses.map((course) => ({ slug: course.slug }));

export const generateMetadata = ({ params }) => {
    const course = getCourse(params.slug);
    return { title: course ? `${course.name} – Oktatás` : "Oktatás" };
};

const fileIcons = {
    pdf: FaFilePdf,
    ppt: FaFilePowerpoint,
    pptx: FaFilePowerpoint,
    doc: FaFileWord,
    docx: FaFileWord,
    xls: FaFileExcel,
    xlsx: FaFileExcel,
    csv: FaFileExcel,
    zip: FaFileArchive,
    rar: FaFileArchive,
    "7z": FaFileArchive,
    py: FaFileCode,
    ipynb: FaFileCode,
    js: FaFileCode,
    html: FaFileCode,
    css: FaFileCode,
    sql: FaFileCode,
    png: FaFileImage,
    jpg: FaFileImage,
    jpeg: FaFileImage,
    svg: FaFileImage,
    mp4: FaFileVideo,
};

const CoursePage = ({ params }) => {
    const course = getCourse(params.slug);
    if (!course) notFound();

    const sections = getMaterials(course.slug);

    return (
        <section className="min-h-[80vh] py-12">
            <div className="container mx-auto flex flex-col gap-10 max-w-[960px]">
                <Link href="/oktatas" className="flex items-center gap-2 text-white/60 hover:text-accent transition-all w-max">
                    <BsArrowLeft />
                    <span>Vissza a tantárgyakhoz</span>
                </Link>

                {/* header */}
                <div className="flex flex-col gap-4">
                    <span className="text-accent text-sm uppercase tracking-wider">
                        {course.themeNum} · {course.theme}
                    </span>
                    <h1 className="text-4xl xl:text-5xl font-bold">{course.name}</h1>
                    {course.en && <p className="text-white/40 text-xl italic">{course.en}</p>}
                    <div className="flex flex-wrap items-center gap-3">
                        {course.langs.map((lang) => (
                            <span key={lang} className="text-xs font-semibold px-2 py-1 rounded bg-white/5 text-accent border border-accent/30">
                                {lang}
                            </span>
                        ))}
                        <span className="text-white/60 text-sm">
                            {institution.name} · {institution.department}
                        </span>
                    </div>
                </div>

                <div className="border-b border-white/10" />

                {/* materials */}
                {sections.length === 0 ? (
                    <div className="bg-[#232329] rounded-xl p-10 flex flex-col items-center text-center gap-4">
                        <FaFolderOpen className="text-5xl text-accent/60" />
                        <h2 className="text-2xl font-bold">Az anyagok hamarosan felkerülnek</h2>
                        <p className="text-white/60 max-w-[480px]">
                            A tantárgyhoz tartozó előadásdiák, gyakorlati feladatok és segédanyagok itt lesznek elérhetők.
                        </p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-10">
                        {sections.map((section) => (
                            <div key={section.title} className="flex flex-col gap-4">
                                <h2 className="text-2xl font-bold flex items-center gap-3">
                                    <span className="w-[6px] h-[24px] rounded bg-accent" />
                                    {section.title}
                                    <span className="text-white/40 text-base font-normal">({section.files.length})</span>
                                </h2>
                                <ul className="flex flex-col gap-3">
                                    {section.files.map((file) => {
                                        const Icon = fileIcons[file.ext] ?? FaFileAlt;
                                        return (
                                            <li key={file.href}>
                                                <a
                                                    href={file.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group bg-[#232329] rounded-xl px-6 py-4 flex items-center justify-between gap-4 border border-transparent hover:border-accent/50 transition-all"
                                                >
                                                    <div className="flex items-center gap-4 min-w-0">
                                                        <Icon className="text-2xl text-accent shrink-0" />
                                                        <div className="flex flex-col min-w-0">
                                                            <span className="truncate group-hover:text-accent transition-all">{file.name}</span>
                                                            <span className="text-white/40 text-xs uppercase">
                                                                {file.ext} · {formatSize(file.size)}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <BsDownload className="text-xl text-white/40 group-hover:text-accent shrink-0 transition-all" />
                                                </a>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default CoursePage;
