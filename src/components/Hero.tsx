import Logo from "@/assets/logo.svg";
import LogoBlue from "@/assets/logo-blue.svg";
import LogoBlack from "@/assets/logo-black.svg";
import LogoGreen from "@/assets/logo-green.svg";
import LogoPurple from "@/assets/logo-purple.svg";
import Image from "next/image";
import DashedBorder from "@/assets/dashed-border.svg";
import ArrowBlur from "@/assets/arrow-blur.svg";

export default function Hero() {
  return (
    <section
      className="flex flex-col items-center justify-center text-center text-white h-[837px]"
      style={{
        background:
          "linear-gradient(270.09deg, #5BA09C 0.06%, #6696E8 45.18%, #6D03F5 99.91%)",
      }}
    >
      <div>
        <div className="flex flex-row  items-center justify-center">
          <div className="flex flex-row items-center justify-center">
            <Image
              src={LogoBlue}
              width={84}
              height={84}
              alt="Blue logo"
              className="translate-x-8 rounded-full p-3 bg-[#FFFFFF33]"
            />
            <Image
              src={LogoBlack}
              width={120}
              height={120}
              alt="Black logo"
              className="z-10 bg-[#FFFFFF33] p-3 rounded-full"
            />
          </div>

          <div className="flex flex-row items-center p-26 rounded-full">
            <div
              className="p-[1px] w-14 h-14 rounded-full translate-x-3 "
            >
              <button className="flex items-center justify-center w-14 h-14 rounded-full bg-transparent ">
                <Image
                  src={ArrowBlur}
                  width={56}
                  height={56}
                  alt="Arrow left"
                  className="rotate-180"
                />
              </button>
            </div>
            <div className="relative rounded-full">
              <Image
                src={DashedBorder}
                width={505}
                height={505}
                alt="Big logo"
                className="absolute rounded-full top-0"
              />

              <div />
              <div className="p-11 bg-green rounded-full">
                <Image
                  src={Logo}
                  width={405}
                  height={405}
                  alt="Big logo"
                  className="rounded-full"
                />
              </div>

              <div className="absolute inset-x-0 -bottom-14 left-0 rounded-full flex justify-center items-center flex-col">
                <div className="flex flex-row items-center gap-2 mb-4">
                  <div className="flex flex-row gap-1">
                    <div className="h-1 w-1 bg-white rounded-full opacity-20" />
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
                    <div className="h-1 w-1 bg-white rounded-full opacity-20" />
                  </div>
                </div>
                <h1
                  className="text-6xl font-bold font-heading mb-5"
                  style={{
                    textShadow: "0px 4px 20px #00000040",
                  }}
                >
                  Wite Group
                </h1>
                <p className="max-w-xl mx-auto">
                  The holding that unites technology, innovation, and business
                  intelligence, driving growth across all group companies.
                </p>
              </div>
            </div>
            <div className="p-[1px] w-14 h-14 rounded-full -translate-x-7">
              <button className="flex items-center justify-center w-14 h-14 rounded-full bg-transparent">
                <Image
                  src={ArrowBlur}
                  width={56}
                  height={56}
                  alt="Arrow left"
                  className=""
                />
              </button>
            </div>
          </div>

          <div className="flex flex-row items-center justify-center">
            <Image
              src={LogoPurple}
              width={120}
              height={120}
              alt="Purple logo"
              className="translate-x-8 z-10 rounded-full p-3 bg-[#FFFFFF33]"
            />
            <Image
              src={LogoGreen}
              width={84}
              height={84}
              alt="Green logo"
              className="bg-[#FFFFFF33] p-3 rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
