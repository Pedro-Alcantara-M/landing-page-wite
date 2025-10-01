import About from "@/app/components/About";
import Culture from "@/app/components/Culture";
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import Hero from "@/app/components/Hero";
import Partners from "@/app/components/Partners";
import Stats from "@/app/components/Stats";
import WhyChoose from "@/app/components/WhyChoosen";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <WhyChoose />
      <About />
      <Stats />
      <Culture />
      <Partners />
      <Footer />
    </main>
  );
}
