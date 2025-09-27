import About from "@/components/About";
import Culture from "@/components/Culture";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import WhyChoose from "@/components/WhyChoosen";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <WhyChoose />
      <Culture />
      <Stats />
      <Footer />
    </main>
  );
}
