"use client"

import {
    FaCode, FaNetworkWired, FaShieldAlt, FaChartBar, FaGlobe, FaDraftingCompass,
    FaChalkboardTeacher, FaBookOpen, FaUsers, FaBalanceScale, FaHandshake, FaLightbulb,
} from "react-icons/fa"


//publikációk, konferenciák
const pubkonf = {
    title: "Publikációk, konferenciák",
    description: "Megjelent tanulmányaim, konferencia-előadásaim és kutatási kiadványaim jegyzéke.",
    items: [
        {
            title: "Döntéshozatal és hatalmi dinamikák – multidiszciplináris megközelítésben",
            subtitle: "18. évf. 2. sz., 169–182. o. · Társszerző: Németh Richárd",
            type: "Folyóiratcikk",
            venue: "Jog – Állam – Politika: Jog- és politikatudományi folyóirat",
            year: "2026",
            link: "https://doi.org/10.58528/JAP.2026.18-2.169"
        },
        {
            title: "XXII. OGIK Országos Gazdaságinformatikai Konferencia",
            subtitle: "„Túl a hype-on – Mi működik valójában a digitális gazdaságban?”",
            type: "Konferencia",
            venue: "Milton Friedman Egyetem, Budapest",
            year: "2026",
            link: "https://uni-milton.hu/konferencia/ogik26/"
        },
        {
            title: "Fenntarthatóság és játékosítás - Egyéni érdekek, közös célok ",
            subtitle: "Absztraktkötet",
            type: "Tanulmány",
            venue: "XXI. OGIK Országos Gazdaságinformatikai Konferencia",
            year: "2025",
            link: "https://konferencia.unideb.hu/sites/default/files/upload_documents/absztraktkotet_ogik2025_0.pdf"
        },
        {
            title: "COS2025 ",
            subtitle: "Fenntarthatósági konferencia",
            type: "Tanulmány",
            venue: "Széchenyi István Egyetem, Győr",
            year: "2025",
            link: "https://cos.sze.hu/home"
        },
        {
            title: "XXI. OGIK Országos Gazdaságinformatikai Konferencia ",
            subtitle: "Konferencia",
            type: "Tanulmány",
            venue: "Debreceni Egyetem, Debrecen",
            year: "2025",
            link: ""
        },
        {
            title: "A neurális hálózatok fejlődése és alkalmazása a modern mesterséges intelligenciában ",
            subtitle: "Smart Law Research Group – Working Paper No. 2 (2025)",
            type: "Tanulmány",
            venue: "Smart Law Research Group, Lébény",
            year: "2025",
            link: "https://www.smartlawresearch.hu/storage/app/media/Kiadvanyok/slrgwp_2-2025.pdf"
        },
    ]
}

//about
const about = {
    title: 'Magamról'
}


//Tanfolyamok, kuruzsok
const tanfkur = {
    title: 'Tanfolyamok, kurzusok',
    description: 'Szakmai továbbképzések és tanúsítvánnyal záruló kurzusok, amelyek az oktatói és fejlesztői munkámat támogatják.',
    items: [
        {
            institution: "CISCO Networking Academy",
            degree: "CCNA1 Course"
        },
        {
            institution: "CISCO Networking Academy",
            degree: "CCNA2 Course"
        },
        {
            institution: "CISCO Networking Academy",
            degree: "IT Essentials"
        },
        {
            institution: "CISCO Networking Academy",
            degree: "Python essentials"
        },
        {
            institution: "Udemy",
            degree: "CompTIA Security+"
        },
        {
            institution: "Udemy",
            degree: "Digital marketing"
        },
        {
            institution: "Udemy",
            degree: "Sales essentials"
        },
        {
            institution: "Udemy",
            degree: "Ai lead generation"
        }

    ]
}

//TAPASZTALATOK ISMERETEK

const experience = {
    icon: '/assets/resume/badge.svg',
    title: 'Szakmai tapasztalat',
    description: "Felsőoktatási, ipari és vállalkozói pályám főbb állomásai. A részletes szakmai életút a letölthető önéletrajzban olvasható.",
    items: [
        {
            company: "Széchenyi István Egyetem",
            position: "Tanszéki mérnök",
            duration: "2026 - "
        },
        {
            company: "Avatao Innovative Learning Kft.",
            position: "Engineering support",
            duration: "2025 - 2026 "
        },
        {
            company: "Széchenyi István Egyetem",
            position: "Külsős szakértő",
            duration: "2024 - 2026"
        },
        {
            company: "Stäubli Robotics",
            position: "Business developer",
            duration: "2024"
        },
        {
            company: " Mobilis ",
            position: "Demonstrátor",
            duration: "2022 - 2023"
        },
        {
            company: "MetMax Europe ",
            position: "Diák munkatárs",
            duration: "2022"
        },
        {
            company: "Freelancer",
            position: "Egyéni vállalkozó",
            duration: "2021 - "
        },
        {
            company: "McDonald’s Corp",
            position: "Éttermi munkatárs",
            duration: "2017 - 2022"
        },
    ]
}

// TANULMÁNYOK

const education = {
    icon: '/assets/resume/cap.svg',
    title: 'Végzettségek, tanulmányok',
    description: "Felsőfokú tanulmányaim, doktori képzésem, valamint szakmai és sportszakmai képesítéseim. A részletes adatok a letölthető önéletrajzban olvashatók.",
    items: [
        {
            institution: "Széchenyi István Egyetem – MMTDI",
            degree: "Doktorandusz (PhD), informatikai tudományok",
            duration: "2026 - "
        },
        {
            institution: "Széchenyi István Egyetem",
            degree: "Modern technológiák és kiberbiztonság joga MA",
            duration: "2026 - "
        },
        {
            institution: "Széchenyi István Egyetem",
            degree: "Gazdaságinformatikus MSc.",
            duration: "2026 - "
        },
        {
            institution: "Testnevelési Egyetem",
            degree: "Kézilabda edző (C licence)",
            duration: "2025 - "
        },
        {
            institution: "Testnevelési Egyetem",
            degree: "Kézilabda edző (D licence)",
            duration: "2024 - 2025"
        },
        {
            institution: "Széchenyi István Egyetem",
            degree: "Mérnökinformatikus BSc.",
            duration: "2021 - 2026"
        },
        {
            institution: "GYSZC Jedlik Ányos Technikum",
            degree: "CAD-CAM informatikus",
            duration: "2021 - 2022"
        },
        {
            institution: "Kézilabda szövetség",
            degree: "Játékvezető",
            duration: "2019"
        },
        {
            institution: "GYSZC Jedlik Ányos Technikum",
            degree: "Érettségi",
            duration: "2017 - 2021"
        },
    ]
}

//KOMPETENCIÁK

const skills = {
    title: "Készségek",
    description: "Az oktatói, kutatói és szakmai munkám során megszerzett és alkalmazott szakmai és személyes kompetenciák.",
    groups: [
        {
            title: "Szakmai készségek",
            subtitle: "Hard skills",
            items: [
                {
                    icon: <FaCode />,
                    name: "Programozás és webfejlesztés",
                    desc: "Alkalmazás- és webfejlesztés, valamint ezek oktatása kezdő és haladó szinten.",
                    tags: ["Python", "C++", "C#", "JavaScript", "React", "Next.js", "Node.js", "Angular", "Tailwind CSS", "Git"],
                },
                {
                    icon: <FaNetworkWired />,
                    name: "Hálózatok és számítógépes rendszerek",
                    desc: "Hálózattervezés és -üzemeltetés, hardverismeret, operációs rendszerek működése.",
                    tags: ["Cisco CCNA 1–2", "IT Essentials", "Számítógép-architektúrák", "Operációs rendszerek"],
                },
                {
                    icon: <FaShieldAlt />,
                    name: "Kiberbiztonság",
                    desc: "Informatikai biztonsági alapelvek, valamint a modern technológiák jogi és szabályozási háttere.",
                    tags: ["CompTIA Security+", "Hálózatbiztonság", "Kiberbiztonsági szabályozás"],
                },
                {
                    icon: <FaChartBar />,
                    name: "Adatelemzés és üzleti informatika",
                    desc: "Adatvezérelt döntéstámogatás és az informatikai fejlesztések gazdasági értékelése.",
                    tags: ["Üzleti intelligencia", "Adatvizualizáció", "IT-beruházások megtérülése"],
                },
                {
                    icon: <FaGlobe />,
                    name: "Tartalomkezelés és digitális jelenlét",
                    desc: "Tartalomkezelő rendszerek, keresőoptimalizálás és online megjelenés tervezése.",
                    tags: ["WordPress", "SEO", "Digitális marketing", "Figma"],
                },
                {
                    icon: <FaDraftingCompass />,
                    name: "Műszaki tervezés (CAD-CAM)",
                    desc: "Gyártmányrajzok, 3D modellek és CNC programok készítése.",
                    tags: ["AutoCAD", "Inventor", "Edgecam"],
                },
            ],
        },
        {
            title: "Személyes készségek",
            subtitle: "Soft skills",
            items: [
                {
                    icon: <FaChalkboardTeacher />,
                    name: "Oktatás és előadói készség",
                    desc: "Egyetemi kurzusok vezetése magyar és angol nyelven, konferencia-előadások, közérthető ismeretátadás.",
                },
                {
                    icon: <FaBookOpen />,
                    name: "Kutatás és tudományos írás",
                    desc: "Multidiszciplináris kutatómunka, tudományos publikációk és konferenciaanyagok készítése.",
                },
                {
                    icon: <FaUsers />,
                    name: "Vezetés és csapatmunka",
                    desc: "Csapatok felkészítése és motiválása kézilabdaedzőként, együttműködés oktatói és fejlesztői csapatokban.",
                },
                {
                    icon: <FaBalanceScale />,
                    name: "Döntéshozatal nyomás alatt",
                    desc: "Gyors, megalapozott és pártatlan döntések meghozatala – játékvezetői tapasztalattal.",
                },
                {
                    icon: <FaHandshake />,
                    name: "Kommunikáció és ügyfélkapcsolat",
                    desc: "Üzletfejlesztési és ügyfélkapcsolati tapasztalat, igényfelmérés és szakmai tanácsadás.",
                },
                {
                    icon: <FaLightbulb />,
                    name: "Problémamegoldás és mentorálás",
                    desc: "Hallgatók és felhasználók támogatása, módszeres hibakeresés és ismeretátadás demonstrátorként és támogató mérnökként.",
                },
            ],
        },
    ],
}

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'


import { ScrollArea } from "@/components/ui/scroll-area"

import { motion } from "framer-motion"


const Resume = () => {
    return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 2.4, duration: 0.4, ease: 'easeIn' }, }} className="min-h-[80vh] flex items-center justify-center py-12 xl:py-0">
        <div className="container mx-auto">
            {/* <div className="flex flex-col gap-[30px] text-center xl:text-left">
            <h3 className="text-4xl font-bold">Miért engem?</h3>
            <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">asdasd</p>
            </div> */}
            <Tabs defaultValue="Magamról" className="flex flex-col xl:flex-row gap-[60px]">
                <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6">
                    <TabsTrigger value="Magamról">Magamról</TabsTrigger>
                    <TabsTrigger value="Szakmai tapasztalat">Szakmai tapasztalat</TabsTrigger>
                    <TabsTrigger value="Végzettségek, tanulmányok">Végzettségek, tanulmányok</TabsTrigger>
                    <TabsTrigger value="Kompetenciák">Készségek</TabsTrigger>
                    <TabsTrigger value="Tanfkur">Tanfolyamok, kurzusok</TabsTrigger>
                    <TabsTrigger value="Pubkonf">Publikációk, konferenciák</TabsTrigger>

                </TabsList>

                {/* TARTALOM */}

                <div className="min-h-[70vh] w-full">
                    {/* TAPASZTALAT */}
                    <TabsContent value="Szakmai tapasztalat" className="w-full">
                        <div className="flex flex-col gap-[30px] text-center xl:text-left">
                            <h3 className="text-4xl font-bold">{experience.title}</h3>
                            <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{experience.description}</p>
                            <ScrollArea className="h-[400px]">
                                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                                    {experience.items.map((item, index) => {
                                        return (<li key={index} className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1">
                                            <span className="text-accent">{item.duration}</span>
                                            <h3 className="text-xl max-w-[260px] min-h-[60px text-center lg:text-left">{item.position}</h3>
                                            <div className="flex items-center gap-3">
                                                {/* dot */}
                                                <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                                                <p className="text-white/60">{item.company}</p>
                                            </div>
                                        </li>
                                        )
                                    })}
                                </ul>
                            </ScrollArea>
                        </div>
                    </TabsContent>


                    {/* OKTATÁS */}
                    <TabsContent value="Végzettségek, tanulmányok" className="w-full">
                        <div className="flex flex-col gap-[30px] text-center xl:text-left">
                            <h3 className="text-4xl font-bold">{education.title}</h3>
                            <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{education.description}</p>
                            <ScrollArea className="h-[400px]">
                                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                                    {education.items.map((item, index) => {
                                        return (<li key={index} className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1">
                                            <span className="text-accent">{item.duration}</span>
                                            <h3 className="text-xl max-w-[260px] min-h-[60px text-center lg:text-left">{item.degree}</h3>
                                            <div className="flex items-center gap-3">
                                                {/* dot */}
                                                <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                                                <p className="text-white/60">{item.institution}</p>
                                            </div>
                                        </li>
                                        )
                                    })}
                                </ul>
                            </ScrollArea>
                        </div>
                    </TabsContent>

                    {/* KOMPETENCIÁK */}
                    <TabsContent value="Kompetenciák" className="w-full h-full">
                        <div className="flex flex-col gap-[30px]">
                            <div className="flex flex-col gap-[30px] text-center xl:text-left">
                                <h3 className="text-4xl font-bold">{skills.title}</h3>
                                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{skills.description}</p>
                            </div>
                            <ScrollArea className="h-[400px]">
                                <div className="flex flex-col gap-10 pr-4">
                                    {skills.groups.map((group) => (
                                        <div key={group.title} className="flex flex-col gap-5">
                                            <h4 className="text-2xl font-bold flex items-center justify-center xl:justify-start gap-3">
                                                <span className="w-[6px] h-[24px] rounded bg-accent" />
                                                {group.title}
                                                <span className="text-white/40 text-sm font-normal italic">{group.subtitle}</span>
                                            </h4>
                                            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                                                {group.items.map((skill) => (
                                                    <li key={skill.name} className="group bg-[#232329] rounded-xl p-6 flex flex-col gap-3 border border-transparent hover:border-accent/50 transition-all duration-300">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-[48px] h-[48px] shrink-0 rounded-full bg-white/5 group-hover:bg-accent flex justify-center items-center transition-all duration-300">
                                                                <span className="text-xl text-accent group-hover:text-primary transition-all duration-300">{skill.icon}</span>
                                                            </div>
                                                            <h5 className="text-lg font-semibold text-left">{skill.name}</h5>
                                                        </div>
                                                        <p className="text-white/60 text-sm text-left">{skill.desc}</p>
                                                        {skill.tags && (
                                                            <div className="flex flex-wrap gap-2">
                                                                {skill.tags.map((tag) => (
                                                                    <span key={tag} className="text-xs px-2 py-1 rounded bg-white/5 text-accent border border-accent/30">
                                                                        {tag}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </ScrollArea>
                        </div>
                    </TabsContent>





                    {/* MAGAMRÓL */}
                    <TabsContent value="Magamról" className="w-full text-center xl:text-left">
                        <div className="flex flex-col gap-[30px]">
                            <h3 className="text-4xl font-bold">{about.title}</h3>
                            <div>
                                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 text-justify">
                                    Tanszéki mérnökként dolgozom a Széchenyi István Egyetem Informatika Tanszékén, ahol magyar és angol nyelvű kurzusok oktatásában veszek részt. Oktatási tevékenységem a számítógépes rendszerek, a programozás, a webes tartalomkezelés és az üzleti informatika területeit fedi le.
                                </p>
                                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 text-justify mt-4">
                                    Mérnökinformatikus BSc oklevelemet a Széchenyi István Egyetemen szereztem. Jelenleg doktorandusz vagyok az informatikai tudományok területén az MMTDI-n, emellett Gazdaságinformatikus MSc és Modern technológiák és kiberbiztonság joga MA képzésben is folytatom tanulmányaimat.
                                </p>
                                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 text-justify mt-4">
                                    Kutatási érdeklődésem középpontjában a mesterséges intelligencia, a játékosítás és a fenntarthatóság informatikai vonatkozásai, valamint a modern technológiák jogi és kiberbiztonsági kérdései állnak. Eredményeimet hazai konferenciákon és szakmai kiadványokban teszem közzé.
                                </p>
                                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 text-justify mt-4">
                                    Oktatói munkámban arra törekszem, hogy az elméleti alapok mellett a hallgatók a szakmai gyakorlatban is alkalmazható, naprakész ismereteket és szemléletet sajátítsanak el. A tananyagot ezért folyamatosan igazítom a terület fejlődéséhez és az ipari elvárásokhoz.
                                </p>
                                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 text-justify mt-4">
                                    Célom, hogy oktatóként és kutatóként egyaránt hozzájáruljak az informatika tudományterületének fejlődéséhez, és támogassam a hallgatókat abban, hogy felkészült, önálló gondolkodású szakemberekké váljanak.
                                </p>
                            </div>
                        </div>
                    </TabsContent>



                    {/* Tanfolyamok kurzusok */}
                    <TabsContent value="Tanfkur" className="w-full text-center xl:text-left">
                        <div className="flex flex-col gap-[30px]">
                            <h3 className="text-4xl font-bold">{tanfkur.title}</h3>
                            <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 text-justify">{tanfkur.description}</p>
                            <ScrollArea className="h-[400px]">
                                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                                    {tanfkur.items.map((item, index) => {
                                        return (<li key={index} className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1">
                                            <h3 className="text-xl max-w-[260px] min-h-[60px text-center lg:text-left">{item.degree}</h3>
                                            <div className="flex items-center gap-3">
                                                {/* dot */}
                                                <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                                                <p className="text-white/60">{item.institution}</p>
                                            </div>
                                        </li>
                                        )
                                    })}
                                </ul>
                            </ScrollArea>
                        </div>
                    </TabsContent>


                    {/* Publikációk konferenciák */}

                    <TabsContent value="Pubkonf" className="w-full text-center xl:text-left">
                        <div className="flex flex-col gap-[30px]">
                            <h3 className="text-4xl font-bold">{pubkonf.title}</h3>
                            <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 text-justify">{pubkonf.description}</p>

                            <ScrollArea className="h-[400px]">
                                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                                    {pubkonf.items.map((item, index) => {
                                        return (
                                            <li
                                                key={index}
                                                className="bg-[#232329] py-6 px-8 rounded-xl flex flex-col justify-start items-center lg:items-start gap-2"
                                            >
                                                <h3 className="text-lg font-semibold text-center lg:text-left">{item.title}</h3>
                                                {item.subtitle && (
                                                    <p className="text-white/80 text-sm italic text-center lg:text-left">
                                                        {item.subtitle}
                                                    </p>
                                                )}
                                                <div className="flex flex-col gap-1 text-white/60 text-sm text-center lg:text-left">
                                                    <p>{item.type} – {item.year}</p>
                                                    <p>{item.venue}</p>
                                                    {item.link && (
                                                        <a
                                                            href={item.link}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-accent underline"
                                                        >
                                                            Megnyitás
                                                        </a>
                                                    )}
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </ScrollArea>
                        </div>
                    </TabsContent>


                </div>

            </Tabs>
        </div>
    </motion.div>
}




export default Resume