import { Form } from "@/components/Form/Form";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero/Hero";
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
      </div>
    </main>
  );
}
