import { About } from "@/components/sections/About";
import { CapabilitiesStrip } from "@/components/sections/CapabilitiesStrip";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { Products } from "@/components/sections/Products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilitiesStrip />
      <About />
      <Products />
      <Philosophy />
      <Contact />
    </>
  );
}
