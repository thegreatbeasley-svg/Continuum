import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Belonging } from "@/components/sections/Belonging";
import { Continuum } from "@/components/sections/Continuum";
import { Hero } from "@/components/sections/Hero";
import { Introducing } from "@/components/sections/Introducing";
import { Invitation } from "@/components/sections/Invitation";
import { Lifestyle } from "@/components/sections/Lifestyle";
import { Rethinking } from "@/components/sections/Rethinking";
import { contact } from "@/site.config";

export default function Home() {
  return (
    <>
      <Header contactEnabled={contact.enabled} />
      <main id="main">
        <Hero />
        <Rethinking />
        <Introducing />
        <Lifestyle />
        <Continuum />
        <Belonging />
        <Invitation />
      </main>
      <Footer />
    </>
  );
}
