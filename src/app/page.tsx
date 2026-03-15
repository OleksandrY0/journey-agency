import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero/Hero";
import { ServicesSlider } from "@/components/ServicesSlider/ServicesSlider";

export default function Home() {
  return (
    <main>
      <Header />
      <div className="page">
        <Hero />
        <ServicesSlider />
      </div>
    </main>
  );
}
