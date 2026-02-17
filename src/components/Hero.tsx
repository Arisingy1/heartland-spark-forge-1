import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Фонд Созидания"
          className="w-full h-full object-cover scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-foreground/80 via-foreground/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-hero mix-blend-multiply opacity-60" />
      </div>

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-32 left-10 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />

      <div className="relative container mx-auto px-4 py-32 md:py-40">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left content - 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:col-span-3"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 px-5 py-2 mb-8"
            >
              <Sparkles className="text-gold" size={16} />
              <span className="text-sm font-medium text-primary-foreground/90">Благотворительный фонд</span>
            </motion.div>

            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] xl:text-5xl font-bold text-primary-foreground leading-[1.15] mb-8 uppercase">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="block"
              >
                Фонд поддержки
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="block text-gradient-primary"
                style={{ WebkitTextFillColor: "transparent", backgroundImage: "var(--gradient-accent)" }}
              >
                социально-культурных
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="block"
              >
                инициатив
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="block text-gold"
              >
                и бизнес проектов
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg md:text-xl text-primary-foreground/85 leading-relaxed max-w-xl mb-10"
            >
              Мы объединяем людей, бизнес и творческие инициативы для создания значимых социальных, культурных и образовательных проектов.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#partners"
                className="group relative rounded-2xl bg-primary px-8 py-4 text-base font-bold text-primary-foreground overflow-hidden transition-all duration-500 hover:shadow-glow hover:scale-105 text-center"
              >
                <span className="relative z-10">Поддержать фонд</span>
                <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </a>
              <a
                href="#partners"
                className="rounded-2xl bg-secondary/90 backdrop-blur-sm px-8 py-4 text-base font-bold text-secondary-foreground hover:bg-secondary transition-all duration-300 hover:scale-105 text-center"
              >
                Стать партнёром
              </a>
              <a
                href="#participants"
                className="rounded-2xl border-2 border-primary-foreground/30 px-8 py-4 text-base font-bold text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/50 transition-all duration-300 hover:scale-105 backdrop-blur-sm text-center"
              >
                Подать проект
              </a>
            </motion.div>

            {/* Micro-trigger */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.6 }}
              className="mt-6 flex flex-wrap items-center gap-3 text-sm text-primary-foreground/60"
            >
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-primary/70 inline-block"></span> Прозрачная поддержка</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-primary/70 inline-block"></span> Экспертный отбор</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-primary/70 inline-block"></span> Долгосрочный результат</span>
            </motion.div>
          </motion.div>

          {/* Right side - decorative card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
            className="lg:col-span-2 hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-accent rounded-3xl blur-2xl opacity-20 animate-pulse" />
              <div className="relative bg-primary-foreground/10 backdrop-blur-xl rounded-3xl border border-primary-foreground/20 p-8 space-y-6">
                <div className="text-center">
                  <div className="font-display text-6xl font-bold text-gold mb-1">9</div>
                  <div className="text-sm text-primary-foreground/70">активных проектов</div>
                </div>
                <div className="h-px bg-primary-foreground/20" />
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="font-display text-3xl font-bold text-primary-foreground">15K+</div>
                    <div className="text-xs text-primary-foreground/60">участников</div>
                  </div>
                  <div>
                    <div className="font-display text-3xl font-bold text-primary-foreground">25+</div>
                    <div className="text-xs text-primary-foreground/60">регионов и стран</div>
                  </div>
                </div>
                <div className="h-px bg-primary-foreground/20" />
                <div className="text-center">
                  <div className="font-display text-3xl font-bold text-coral">120+</div>
                  <div className="text-xs text-primary-foreground/60">партнёров и экспертов</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs text-primary-foreground/50 tracking-widest uppercase">Листайте</span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown className="text-primary-foreground/50" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
