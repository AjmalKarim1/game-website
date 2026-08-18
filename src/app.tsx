import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Story } from "@/components/story";

const App = () => {
  return (
    <div className="relative min-h-screen w-screen overflow-x-hidden bg-blue-50">
      <SmoothScroll />
      <div className="grain" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Features />
        <Story />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};
export default App;
