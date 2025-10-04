"use client";
import About from "@/app/components/About";
import Culture from "@/app/components/Culture";
import Footer from "@/app/components/Footer";
import Hero from "@/app/components/Hero";
import Partners from "@/app/components/Partners";
import Stats from "@/app/components/Stats";
import WhyChoose from "@/app/components/WhyChoosen";
import { Carousel } from "./components/ui/carousel";
import { LocaleProvider } from "@/context/useLocale";

export default function Home() {

 
  return (
    <main>
      <LocaleProvider>
        <Carousel draggable="false" opts={{ loop: true }}>
          <Hero />
          <WhyChoose />
          <About />
          <Stats />
          <Culture />
          <Partners />
          <Footer />
        </Carousel>
      </LocaleProvider>
    </main>
  );
}
