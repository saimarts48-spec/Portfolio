import Image from "next/image";
import Hero from "./components/Hero";
import WhyUs from "./components/Whyus";
import Contact from "./components/contact";

export default function Home() {
  return (
    <div>
      <Hero />
      <WhyUs />
      <Contact />
    </div>
  );
}
