import ExcellenceIcon from "@/assets/excellence.svg";
import AgillityIcon from "@/assets/agillity.svg";
import EntrepreneurialIcon from "@/assets/circle-check.svg";
import ImpactIcon from "@/assets/impact.svg";
import GlobalIcon from "@/assets/global.svg";
import CollaborationIcon from "@/assets/collaboration.svg";
import Image from "next/image";

const values = [
  {
    title: "Excellence as Standard",
    desc: "Quality guides every project and decision.",
    icon: ExcellenceIcon,
  },
  {
    title: "Agility & Adaptability",
    desc: "We move fast and evolve with the market.",
    icon: AgillityIcon,
  },
  {
    title: "Entrepreneurial Spirit",
    desc: "We encourage vision, initiative, and bold ideas.",
    icon: EntrepreneurialIcon,
  },
  {
    title: "Impact & Responsibility",
    desc: "We grow with ethics and purpose.",
    icon: ImpactIcon,
  },
  {
    title: "Global Mindset",
    desc: "We think beyond borders to create worldwide opportunities.",
    icon: GlobalIcon,
  },
  {
    title: "Collaboration & Trust",
    desc: "Strong partnerships and teamwork drive our success.",
    icon: CollaborationIcon,
  },
];

export default function Culture() {
  return (
    <section
      id="culture"
      className="py-30"
      style={{
        background: "linear-gradient(90deg, #6D03F5 0%, #5BA09C 100%)",
      }}
    >
      <div className="max-w-[1240px] mx-auto px-14">
        <h2 className="text-[64px] font-bold mb-18 text-center text-white">Culture</h2>
        <div className="flex flex-row flex-wrap gap-6 justify-center">
          {values.map((v) => (
            <div
              key={v.title}
              className="w-[360px] h-[298px] p-10 rounded-[20px] text-center bg-[#FFFFFF03] flex flex-col items-start  mx-auto border-1 border-[#FFFFFF1A]"
            >
              <Image src={v.icon} width={40} height={40} alt={`${v.title} icon`} className="pb-[30px]" />

              <p className="text-white font-medium text-xl">{v.title}</p>
              <p className="mt-2 text-white opacity-80 text-start">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
