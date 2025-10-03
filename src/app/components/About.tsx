import PeopleImg from "@/assets/people.png";
import Image from "next/image";
import { translations } from "../translation";
import { useLocale } from "../context/useLocale";

export default function About() {
  const {locale} = useLocale()

  return (
    <section id="about" className="pb-16 bg-[#FAFAFA] pt-30">
      <div className="relative max-w-7xl mx-auto gap-8 px-6 flex justify-start max-lg:flex-col-reverse">
        <Image
          src={PeopleImg}
          alt="Picture of the author"
          className="w-[883px] h-[662px] max-lg:w-full max-lg:h-full "
        />

        <div
          className="text-white px-8 py-8 rounded-3xl self-center h-full min-lg:hidden w-full"
          style={{
            background:
              "linear-gradient(90deg, #6D03F5 -4.68%, #5BA09C 95.32%)",
          }}
        >
          <h2 className="text-5xl font-bold mb-4 pt-8 max-sm:text-3xl">
            {translations[locale].about.title}
          </h2>
          <p
            className="mb-4 text-[22px] max-sm:text-base"
            dangerouslySetInnerHTML={{
              __html: translations[locale].about.content,
            }}
          />
        </div>

        <div
          className="absolute top-26 right-5 text-white px-8 pt-8 rounded-3xl self-center w-[535px] h-[452px] max-lg:hidden"
          style={{
            background:
              "linear-gradient(90deg, #6D03F5 -4.68%, #5BA09C 95.32%)",
          }}
        >
          <h2 className="text-5xl font-bold mb-4 pt-8">
            {translations[locale].about.title}
          </h2>
          <p
            className="mb-4 text-[22px]"
            dangerouslySetInnerHTML={{
              __html: translations[locale].about.content,
            }}
          />
        </div>
      </div>
    </section>
  );
}
