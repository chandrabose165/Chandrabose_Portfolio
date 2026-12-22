import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import portraitImage from "@/assets/bose11.jpg";

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ backgroundImage: `url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50 hero-overlay-glow" />
      
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-24">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(260px,0.8fr)_minmax(0,1.2fr)]">
          <div className="animate-fade-in-up mx-auto w-full max-w-sm md:mx-0">
            <img
              src={portraitImage}
              alt="Varisa Chandrabose"
              className="aspect-[3/4] w-full rounded-3xl border border-white/20 object-cover object-top shadow-2xl"
            />
          </div>

          <div className="animate-fade-in-up text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-text-gradient bg-clip-text text-transparent">
            Varisa Chandrabose
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light">
            Data Science Graduate & Full-Stack Developer
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl leading-relaxed">
            Motivated B.Tech Computer Science Engineering graduate eager to apply Java development, 
            Spring Boot, and full stack skills to build scalable and efficient software solutions. 
            Seeking opportunities in product-driven organizations to deliver real-world impact through clean and reliable code.
            
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center mb-16">
            <Button 
              size="lg" 
              className="bg-hero-gradient hover:shadow-glow transition-all duration-300 px-8 py-4 text-lg font-medium"
              onClick={() => scrollToSection('education')}
            >
              View My Journey
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </Button>
          </div>
          
          <div className="flex justify-center md:justify-start space-x-6">
            <a 
              href="https://github.com/chandrabose165" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary-glow transition-colors duration-300"
            >
              <Github className="w-6 h-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/varisachandrabose" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-accent-glow transition-colors duration-300"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a 
              href="mailto:VarisaChandrabose20@gmail.com"
              className="text-gray-400 hover:text-primary-glow transition-colors duration-300"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 transform -translate-x-1/2 animate-bounce">
        <ArrowDown 
          className="w-6 h-6 text-gray-400 cursor-pointer" 
          onClick={() => scrollToSection('about')}
        />
      </div>
    </section>
  );
}