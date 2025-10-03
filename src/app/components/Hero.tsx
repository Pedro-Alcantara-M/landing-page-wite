"use client";

import LogoBlue from "@/assets/logo-blue.svg";
import LogoBlack from "@/assets/logo-black.svg";
import LogoGreen from "@/assets/logo-green.svg";
import LogoPurple from "@/assets/logo-purple.svg";
import Logo from "@/assets/logo.svg";
import Image from "next/image";
import DashedBorder from "@/assets/dashed-border.svg";
import { motion } from "framer-motion";
import { HeroCarousel } from "./Carousel";
import { useCarousel } from "./ui/carousel";
import Header from "./Header";
import { Locale, translations } from "../translation";
import { useLocale } from "../context/useLocale";

const logoIcons = [LogoBlue, LogoBlack, Logo, LogoPurple, LogoGreen];
const total = logoIcons.length;

const linearGradientClasses = [
  "bg-[linear-gradient(90deg,#53AEFB_0%,#347FDB_100%)]",
  "bg-[linear-gradient(90deg,#3A3A3A_0%,#050505_100%)]",
  "bg-[linear-gradient(270.09deg,#5BA09C_0.06%,#6696E8_45.18%,#6D03F5_99.91%)]",
  "bg-[linear-gradient(90deg,#8200FE_0%,#5505EC_100%)]",
  "bg-[linear-gradient(90deg,#50D2CC_0%,#038F87_100%)]",
];

export default function Hero() {
  const { currentIndex, lastAction } = useCarousel();
  const { locale } = useLocale();
  const nextLogo = logoIcons[(currentIndex + 1) % total];
  const nextNextLogo = logoIcons[(currentIndex + 2) % total];
  const previousLogo = logoIcons[(currentIndex - 1 + total) % total];
  const previousPrevLogo = logoIcons[(currentIndex - 2 + total) % total];

  return (
    <section
      className={`flex flex-col px-4 items-center justify-between max-md:justify-start text-center text-white h-[837px] ${linearGradientClasses[currentIndex]} transition-colors ease-in duration-400`}
    >
      <Header />
      <div>
        <div className="max-w-[1240px] h-full flex flex-row items-center justify-center max-md:mb-auto">
          <div className="flex flex-row items-center justify-center max-lg:hidden">
            <motion.div
              key={`prevPrev-${currentIndex}-${lastAction}`}
              initial={{
                opacity: 0,
                x: lastAction === "prev" ? -30 : 30,
                scale: 1,
              }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{
                opacity: 0,
                x: lastAction === "prev" ? 30 : -30,
                scale: 1,
              }}
              transition={{ duration: 0.4 }}
            >
              <Image
                src={previousPrevLogo}
                width={133}
                height={133}
                alt="Blue logo"
                className="z-0 translate-x-8 rounded-full p-3 bg-[#FFFFFF33]"
              />
            </motion.div>
            <motion.div
              key={`prev-${currentIndex}-${lastAction}`}
              initial={{
                opacity: 0,
                x: lastAction === "next" ? 50 : -50,
                scale: 1,
              }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{
                opacity: 0,
                x: lastAction === "next" ? -50 : 50,
                scale: 1,
              }}
              transition={{ duration: 0.4 }}
            >
              <Image
                src={previousLogo}
                width={170}
                height={170}
                alt="Black logo"
                className="z-50 bg-[#FFFFFF33] p-3 rounded-full"
              />
            </motion.div>
          </div>

          <div className="flex flex-row items-center p-26 rounded-full">
            <div className="relative rounded-full mx-auto ">
              <Image
                src={DashedBorder}
                alt="Big logo"
                className="absolute inset-0 m-auto rounded-full w-[505px] h-[505px] max-md:w-[330px] max-md:h-[330px] max-sm:w-[250px] max-sm:h-[250px]"
              />

              <HeroCarousel />

              <div />

              <div className="absolute inset-x-0 -bottom-14 left-0 rounded-full flex justify-center items-center flex-col max-sm:-bottom-20">
                <div className="flex flex-row items-center gap-2 mb-4">
                  <div className="flex flex-row gap-1">
                    <div className="h-1 w-1 bg-white rounded-full opacity-20" />
                    <div className="h-1 w-1 bg-white rounded-full opacity-20" />
                  </div>

                  <div className="relative">
                    <div className="h-3.5 w-3.5 opacity-20 bg-white rounded-full flex items-center justify-center" />
                    <div className="absolute h-1 w-1 bg-white rounded-full z-80 top-[5px] left-[5px]" />
                  </div>
                  <div className="flex flex-row gap-1">
                    <div className="h-1 w-1 bg-white rounded-full opacity-20" />
                    <div className="h-1 w-1 bg-white rounded-full opacity-20" />
                  </div>
                </div>
                <h1
                  className="text-6xl font-bold font-heading mb-5 max-md:text-5xl"
                  style={{
                    textShadow: "0px 4px 20px #00000040",
                  }}
                >
                  {translations[locale].hero.title}
                </h1>
                <p className="max-w-xl mx-auto max-md:text-sm break-words max-sm:max-w-[300px]">
                  {translations[locale].hero.subtitle}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-row items-center justify-end max-lg:hidden">
            <motion.div
              key={`next-${currentIndex}-${lastAction}`}
              initial={{
                opacity: 0,
                x: lastAction === "next" ? 30 : -30,
                scale: 1,
              }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{
                opacity: 0,
                x: lastAction === "next" ? -30 : 30,
                scale: 1,
              }}
              transition={{ duration: 0.4 }}
            >
              <Image
                src={nextLogo}
                width={170}
                height={170}
                alt="Purple logo"
                className="translate-x-8 z-10 rounded-full p-3 bg-[#FFFFFF33]"
              />
            </motion.div>

            <motion.div
              key={`nextNext-${currentIndex}-${lastAction}`}
              initial={{
                opacity: 0,
                x: lastAction === "next" ? 50 : -50,
                scale: 1,
              }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{
                opacity: 0,
                x: lastAction === "next" ? -50 : 50,
                scale: 1,
              }}
              transition={{ duration: 0.4 }}
            >
              <Image
                src={nextNextLogo}
                width={133}
                height={133}
                alt="Green logo"
                className="bg-[#FFFFFF33] p-3 rounded-full"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
