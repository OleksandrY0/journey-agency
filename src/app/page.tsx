import { Footer } from "@/components/Footer";
import { Form } from "@/components/Form";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { ServicesSlider } from "@/components/ServicesSlider";

export default function Home() {
  return (
    <main>
      <Header />
      <div className="page">
        <Hero />
        <ServicesSlider />
        <Services />
        <Form />
        <Footer />
      </div>
    </main>
  );
}
