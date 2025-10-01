import RocketSVG from "@/assets/rocket.svg";
import EcosystemIcon from "@/assets/ecosystem.svg";
import GrowthIcon from "@/assets/growth.svg";
import InnovationIcon from "@/assets/innovation.svg";
import SecurityIcon from "@/assets/security.svg";
import ArrowGradientIcon from "@/assets/arrow-gradient.svg";
import ChartIcon from "@/assets/chart.svg";
import Image from "next/image";

const features = [
  {
    title: "Constant innovation",
    icon: InnovationIcon,
    desc: (
      <>
        Solutions that evolve with the <br />
        market.
      </>
    ),
  },
  {
    title: "Security first",
    icon: SecurityIcon,
    desc: (
      <>
        Agile compliance and reliable <br /> processes.
      </>
    ),
  },
  {
    title: "Integrated ecosystem",
    icon: EcosystemIcon,
    desc: (
      <>
        Companies that complement <br />
        each other.
      </>
    ),
  },
  {
    title: "Accelerated growth",
    icon: GrowthIcon,
    desc: (
      <>
        Strategies to scale businesses <br />
        sustainably.
      </>
    ),
  },
];

export default function WhyChoose() {
  return (
    <section className="py-30 bg-[#FAFAFA] pb-30" id="companie">
      <div className="max-w-[1240px] mx-auto flex flex-row ">
        <div className="flex flex-col flex-1">
          <h2 className="text-5xl font-semibold mb-6 text-primaryText">
            Why choose Wite Group?
          </h2>
          <p className="mb-10 max-w-3xl text-[18px] text-primaryText">
            Our ecosystem connects innovation, technology, and strategy so your
            company
            <br />
            can reach the next level with security, efficiency, and scalability.
          </p>
          <div className="flex flex-col pt-10 gap-23">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex justify-between items-center space-x-3"
              >
                <div className="flex flex-row items-center gap-4">
                  <Image
                    src={f.icon}
                    width={42}
                    height={42}
                    alt={f.title}
                    className="text-primaryText"
                  />
                  <p className="text-lg text-primaryText font-semibold">
                    {f.title}
                  </p>
                </div>
                <span className="text-base text-primaryText opacity-60 text-end">
                  {f.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="pl-6 rounded-xl text-white flex flex-col gap-6">
          <div
            className="relative rounded-3xl"
            style={{
              width: "340px",
              height: "340px",
              background: "linear-gradient(180deg, #6D03F5 0%, #5BA09C 100%)",
            }}
          >
            <div className="absolute -top-16.5 -left-6 w-[600px] h-[600px]">
              <Image
                src={RocketSVG}
                alt="Rocket icon"
                style={{
                  width: "422px",
                  height: "412px",
                }}
              />
            </div>
          </div>
          <div className="py-6 px-8 rounded-3xl bg-[#6D03F508] w-[340px]">
            <Image src={ChartIcon} alt="Chart icon" width={35} height={40} />

            <p className="text-[32px] text-primaryText font-medium mb-2 leading-tight pt-3 pb-2">
              Ready to scale your business?
            </p>
            <p className="mb-4 text-primaryText opacity-60 text-base">
              Take your business to the next level with Wite Group
            </p>

            <button
              className="flex flex-row justify-between items-center w-[276px] px-6 py-3.5 rounded-full text-base font-semibold text-center text-white"
              style={{
                background: "linear-gradient(270deg, #5BA09C 0%, #6D03F5 100%)",
                boxShadow: "0px 4px 20px 0px #FFFFFF1A",
              }}
            >
              Começar Agora
              <Image
                src={ArrowGradientIcon}
                alt="Arrow right icon"
                width={60}
                height={40}
                className="py-2.5 px-6 rounded-ful bg-white rounded-2xl"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
