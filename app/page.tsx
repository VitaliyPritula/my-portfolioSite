import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";
import { Why } from "@/components/why";
import { Work } from "@/components/work";

const Page = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Services />
      <Why />
      <Work />
      <Process />
      <Testimonials />
      <Faq />
    </main>
    <Contact />
    <Footer />
  </>
);

export default Page;
