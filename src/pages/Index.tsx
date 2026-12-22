import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const items = new Set<Element>();

    sections.forEach((section) => {
      section.querySelectorAll(
        "h1, h2, h3, h4, p, li, label, input, textarea, button, [class*='bg-card-gradient']",
      ).forEach((element) => items.add(element));
    });

    items.forEach((item, index) => {
      item.classList.add("scroll-reveal-item");
      item.classList.remove("animate-fade-in-up", "animate-card-pop");
      item.setAttribute("data-reveal-index", String(index % 8));
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-reveal-item-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <About />
      <Education />
      <Skills />
      <Certifications />
      <Projects />
      <Experience />
      <Contact />
      
      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
          Varisa Chandrabose. Built with React and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
