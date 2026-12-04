"use client";

import React from "react";
import Head from "next/head";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";

// Komponensek
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import Stats from "@/components/Stats";

const Home = () => {
  return (
    <>
      <Head>
        <title>Gaál Márk – Tanszéki mérnök, Széchenyi István Egyetem</title>
        <meta
          name="description"
          content="Gaál Márk tanszéki mérnök a Széchenyi István Egyetem Informatika Tanszékén, doktorandusz az MMTDI-n. Oktatási területei: számítógépes rendszerek, programozás, üzleti informatika."
        />
        <meta
          name="keywords"
          content="Gaál Márk, Széchenyi István Egyetem, Informatika Tanszék, tanszéki mérnök, doktorandusz, MMTDI, egyetemi oktatás, Python programozás, számítógép architektúrák, üzleti intelligencia, webfejlesztés Győr"
        />
        <meta property="og:title" content="Gaál Márk – Tanszéki mérnök, Széchenyi István Egyetem" />
        <meta
          property="og:description"
          content="Tanszéki mérnök a Széchenyi István Egyetem Informatika Tanszékén, doktorandusz az MMTDI-n. Egyetemi oktatás, kutatás és webfejlesztés."
        />
        <meta property="og:image" content="/your-image-url.jpg" />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Gaál Márk",
              "jobTitle": "Tanszéki mérnök",
              "affiliation": { "@type": "CollegeOrUniversity", "name": "Széchenyi István Egyetem" },
              "url": "https://www.gaalmark.hu",
              "sameAs": [
                "https://www.linkedin.com/in/gaalmark",
                "https://github.com/markgaal068"
              ],
              "image": "https://www.gaalmark.hu/assets/images/photo.jpg",
              "description": "Gaál Márk tanszéki mérnök a Széchenyi István Egyetem Informatika Tanszékén, doktorandusz az MMTDI-n."
            })
          }}
        />
      </Head>

      {/* Láthatatlan SEO-tartalom */}
      <div className="sr-only">
        <h2>Gaál Márk – Tanszéki mérnök, Széchenyi István Egyetem</h2>
        <p>
          Gaál Márk tanszéki mérnök a Széchenyi István Egyetem Informatika Tanszékén, doktorandusz az MMTDI-n.
          Oktatási területei a számítógépes rendszerek, a programozás és az üzleti informatika.
        </p>
      </div>

      <section className="h-full">
        <div className="container mx-auto h-full">
          <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
            {/* Szöveges rész */}
            <div className="text-center xl:text-left order-2 xl:order-none">
              <h1 className="h1 mb-4">
                Gaál <span className="text-accent">Márk</span>
              </h1>
              <h2 className="text-xl font-semibold mb-4">
                Tanszéki mérnök · Doktorandusz
              </h2>
              <p className="max-w-[500px] mb-6 text-white/80 text-center xl:text-justify">
                A Széchenyi István Egyetem Informatika Tanszékének munkatársaként számítógépes rendszereket, programozást és üzleti informatikát oktatok magyar és angol nyelven. Doktori tanulmányaimat az MMTDI-n folytatom, ezzel párhuzamosan a technológia és a jog kapcsolódási pontjaival is foglalkozom.
              </p>

              {/* Gombok és social ikonok */}
              <div className="flex flex-col xl:flex-row items-center gap-6">
                <Link href="/CVPage">
                  <Button variant="outline" size="lg" className="uppercase flex items-center gap-2">
                    <span>Önéletrajz letöltése</span>
                    <FiDownload className="text-xl" />
                  </Button>
                </Link>
                <div className="mb-8 xl:mb-0">
                  <Social
                    containerStyles="flex gap-6"
                    iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:transition-all duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Kép */}
            <div className="order-1 xl:order-none mb-8 xl:mb-0">
              <Photo alt="Gaál Márk – Tanszéki mérnök, Széchenyi István Egyetem" />
            </div>
          </div>
        </div>
        <Stats />
      </section>
    </>
  );
};

export default Home;
