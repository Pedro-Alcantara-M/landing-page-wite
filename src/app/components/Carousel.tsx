import * as React from "react";
import Image from "next/image";

import {
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/app/components/ui/carousel";

import Logo from "@/assets/logo.svg";
import LogoBlue from "@/assets/logo-blue.svg";
import LogoBlack from "@/assets/logo-black.svg";
import LogoGreen from "@/assets/logo-green.svg";
import LogoPurple from "@/assets/logo-purple.svg";

const logoIcons = [LogoBlue, LogoBlack, Logo, LogoPurple, LogoGreen];

export function HeroCarousel() {
  return (
    <div className="max-w-[740px]">
      <CarouselContent>
        {logoIcons.map((logo, index) => (
          <CarouselItem key={index}>
            <div className="flex flex-row items-center justify-center rounded-full">
              <div className="p-11 bg-green rounded-full">
                <Image
                  src={logo}
                  alt={`Carousel logo ${index}`}
                  className="rounded-full h-[405px] w-[405px] max-md:h-[280px] max-md:w-[280px] max-sm:w-[200px] max-sm:h-[200px]"
                />
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="translate-x-10 max-md:translate-x-25 max-sm:translate-x-35" />
      <CarouselNext className="-translate-x-10  max-md:-translate-x-25  max-sm:-translate-x-35" />
    </div>
  );
}
