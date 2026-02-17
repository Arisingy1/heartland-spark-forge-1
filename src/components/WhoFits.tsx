import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Rocket, Building2, Gem, Users } from "lucide-react";

const blocks = [
  {
    icon: Rocket,
    title: "Авторам проектов",
    desc: "Помогаем с запуском, партнёрами, экспертизой и ресурсами",
    gradient: "from-primary/20 to-coral/20",
    accent: "text-primary",
  },
  {
    icon: Building2,
    title: "Бизнесу и компаниям",
    desc: "Репутационное усиление, участие в значимых проектах",
    gradient: "from-secondary/20 to-teal/20",
    accent: "text-secondary",
  },
  {
    icon: Gem,
    title: "Инвесторам и меценатам",
    desc: "Безопасная точка входа в проверенные социальные и культурные инициативы",
    gradient: "from-gold/20 to-primary/20",
    accent: "text-gold",
  },
  {
    icon: Users,
    title: "Экспертам и командам",
    desc: "Возможность влиять, развиваться и быть частью сильных проектов",
    gradient: "from-coral/20 to-gold/20",
    accent: "text-coral",
  },
];

const WhoFits = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="who-fits" className="py-20 md:py-28 bg-warm relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,hsl(var(--primary)/0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,hsl(var(--secondary)/0.05),transparent_50%)]" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-5">
            Кому подойдёт фонд
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {blocks.map((block, i) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative rounded-3xl bg-gradient-to-br ${block.gradient} p-7 md:p-8 cursor-default border border-border/50 backdrop-blur-sm`}
            >
              <div className="w-14 h-14 rounded-2xl bg-card flex items-center justify-center mb-5 shadow-sm">
                <block.icon className={block.accent} size={26} />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">{block.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{block.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoFits;
