"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaMicrochip, FaPython, FaChartLine, FaLaptopCode, FaUniversity } from "react-icons/fa";
import { BsArrowRight } from "react-icons/bs";
import { themes, allCourses, institution } from "@/lib/courses";

export const themeIcons = {
    chip: FaMicrochip,
    python: FaPython,
    laptop: FaLaptopCode,
    chart: FaChartLine,
};

const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { delay: 2.4, duration: 0.4, ease: "easeIn", staggerChildren: 0.15, delayChildren: 2.5 } },
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const OktatasOverview = ({ materialCounts }) => {
    return (
        <section className="min-h-[80vh] flex flex-col justify-center py-12">
            <div className="container mx-auto">
                <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-12">
                    {/* header */}
                    <motion.div variants={item} className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-6">
                        <div className="flex flex-col gap-4 max-w-[640px]">
                            <div className="flex items-center gap-2 text-accent text-sm uppercase tracking-wider">
                                <FaUniversity />
                                <span>{institution.name} · {institution.department}</span>
                            </div>
                            <h1 className="text-4xl xl:text-5xl font-bold">
                                Oktatott <span className="text-accent">tantárgyak</span>
                            </h1>
                            <p className="text-white/60">
                                Magyar és angol nyelvű egyetemi kurzusok tematikus bontásban. Az egyes tantárgyak oldalán érhetők el a hozzájuk tartozó oktatási segédanyagok.
                            </p>
                        </div>
                        <div className="flex gap-8">
                            <div className="flex items-center gap-3">
                                <span className="text-5xl font-extrabold text-accent">{allCourses.length}</span>
                                <span className="text-white/80 leading-snug">tantárgy</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-5xl font-extrabold text-accent">2</span>
                                <span className="text-white/80 leading-snug">oktatási<br />nyelv</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* themes */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
                        {themes.map((theme) => {
                            const Icon = themeIcons[theme.icon];
                            return (
                                <motion.div
                                    key={theme.num}
                                    variants={item}
                                    className="group bg-[#232329] rounded-xl p-8 flex flex-col gap-6 border border-transparent hover:border-accent/50 transition-all duration-500"
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="w-[60px] h-[60px] rounded-full bg-white/5 group-hover:bg-accent flex justify-center items-center transition-all duration-500">
                                            <Icon className="text-2xl text-accent group-hover:text-primary transition-all duration-500" />
                                        </div>
                                        <span className="text-5xl font-extrabold text-outline text-transparent group-hover:text-outline-hover transition-all duration-500">
                                            {theme.num}
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <h2 className="text-2xl font-bold group-hover:text-accent transition-all duration-500">{theme.title}</h2>
                                        <p className="text-white/60 text-sm">{theme.description}</p>
                                    </div>

                                    <div className="border-b border-white/10" />

                                    <ul className="flex flex-col gap-2">
                                        {theme.courses.map((course) => {
                                            const count = materialCounts[course.slug] ?? 0;
                                            return (
                                                <li key={course.slug}>
                                                    <Link
                                                        href={`/oktatas/${course.slug}`}
                                                        className="group/course flex items-center justify-between gap-4 rounded-lg -mx-3 px-3 py-2 hover:bg-white/5 transition-all"
                                                    >
                                                        <div className="flex items-start gap-3">
                                                            <span className="w-[6px] h-[6px] rounded-full bg-accent mt-[9px] shrink-0" />
                                                            <div className="flex flex-col">
                                                                <span className="group-hover/course:text-accent transition-all">{course.name}</span>
                                                                {course.en && <span className="text-white/40 text-sm italic">{course.en}</span>}
                                                                <span className="text-white/40 text-xs mt-1">
                                                                    {count > 0 ? `${count} anyag` : "Anyagok hamarosan"}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-2 shrink-0">
                                                            {course.langs.map((lang) => (
                                                                <span
                                                                    key={lang}
                                                                    className="text-xs font-semibold px-2 py-1 rounded bg-white/5 text-accent border border-accent/30"
                                                                >
                                                                    {lang}
                                                                </span>
                                                            ))}
                                                            <BsArrowRight className="text-white/40 group-hover/course:text-accent group-hover/course:translate-x-1 transition-all" />
                                                        </div>
                                                    </Link>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default OktatasOverview;
