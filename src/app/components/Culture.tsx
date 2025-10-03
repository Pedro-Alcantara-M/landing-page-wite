import ExcellenceIcon from "@/assets/excellence.svg";
import AgillityIcon from "@/assets/agillity.svg";
import EntrepreneurialIcon from "@/assets/circle-check.svg";
import ImpactIcon from "@/assets/impact.svg";
import GlobalIcon from "@/assets/global.svg";
import CollaborationIcon from "@/assets/collaboration.svg";
import Image from "next/image";
import { translations } from "../translation";
import { useLocale } from "../context/useLocale";

export const cultureIcons = [
  ExcellenceIcon,
  AgillityIcon,
  EntrepreneurialIcon,
  ImpactIcon,
  GlobalIcon,
  CollaborationIcon,
];

export default function Culture() {
  const { locale } = useLocale();
  const { title, items } = translations[locale].culture;

  const values = items.map((item, index) => ({
    ...item,
    icon: cultureIcons[index],
  }));

  return (
    <section
      id="culture"
      className="py-30"
      style={{
        background: "linear-gradient(90deg, #6D03F5 0%, #5BA09C 100%)",
      }}
    >
      <div className="max-w-[1240px] mx-auto px-14 max-sm:px-4">
        <h2 className="text-[64px] font-bold mb-18 text-center text-white">
          {title}
        </h2>
        <div className="flex flex-row flex-wrap gap-6 justify-center">
          {values.map((v) => (
            <div
              key={v.title}
              className="w-[360px] min-h-[298px] p-10 rounded-[20px] text-center bg-[#FFFFFF03] flex flex-col items-start  mx-auto border-1 border-[#FFFFFF1A] max-sm:w-full"
            >
              <Image
                src={v.icon}
                width={40}
                height={40}
                alt={`${v.title} icon`}
                className="pb-[30px]"
              />

              <p className="text-white font-medium text-xl">{v.title}</p>
              <p className="mt-2 text-white opacity-80 text-start">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
