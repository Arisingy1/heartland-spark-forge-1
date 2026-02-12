import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Фонд Созидания"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-hero mix-blend-multiply" />
        <div className="absolute inset-0 bg-foreground/30" />
      </div>

      <div className="relative container mx-auto px-4 py-32 md:py-40">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            Созидаем будущее
            <br />
            <span className="text-gold">вместе</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed max-w-2xl mb-4">
            Мы объединяем людей, бизнес и творческие инициативы для создания значимых социальных, культурных и образовательных проектов.
          </p>
          <p className="text-base md:text-lg text-primary-foreground/75 leading-relaxed max-w-2xl mb-10">
            Фонд существует, чтобы идеи не оставались просто идеями — мы помогаем им стать реальностью, которая меняет жизнь людей к лучшему.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#partners"
              className="rounded-lg bg-primary px-8 py-4 text-base font-semibold text-primary-foreground hover:shadow-glow transition-all duration-300"
            >
              Поддержать фонд
            </a>
            <a
              href="#partners"
              className="rounded-lg bg-secondary px-8 py-4 text-base font-semibold text-secondary-foreground hover:opacity-90 transition-opacity"
            >
              Стать партнёром
            </a>
            <a
              href="#participants"
              className="rounded-lg border-2 border-primary-foreground/40 px-8 py-4 text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
            >
              Подать проект
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="text-primary-foreground/60" size={28} />
      </motion.div>
    </section>
  );
};

export default Hero;
