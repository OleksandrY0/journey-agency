import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero/Hero";

export default function Home() {
  return (
    <main>
      <Header />
      <div className="page">
        <Hero />
      </div>
    </main>
  );
}
