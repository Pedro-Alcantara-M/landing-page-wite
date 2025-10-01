import * as React from "react";
import Image from "next/image";

import {
  Carousel,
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

const logoIcons = [LogoBlue, LogoBlack, Logo, LogoGreen, LogoPurple];

export function HeroCarousel() {
  return (
    <Carousel className="max-w-[740px]" defaultValue={3}>
      <CarouselContent>
        {logoIcons.map((logo, index) => (
          <CarouselItem key={index}>
            <div className="flex flex-row items-center justify-center rounded-full">
                <div className="p-11 bg-green rounded-full">
                  <Image
                    src={logo}
                    width={405}
                    height={405}
                    alt={`Carousel logo ${index}`}
                    className="rounded-full"
                  />
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="translate-x-22" />
      <CarouselNext className="-translate-x-23" />
    </Carousel>
  );
}
