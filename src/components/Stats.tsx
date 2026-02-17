import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Users, MapPin, Handshake, TrendingUp } from "lucide-react";

const stats = [
  { value: "9", label: "Активных проектов", icon: Target, color: "text-primary" },
  { value: "15 000+", label: "Участников и благополучателей", icon: Users, color: "text-secondary" },
  { value: "25+", label: "Регионов и стран", icon: MapPin, color: "text-coral" },
  { value: "120+", label: "Партнёров и экспертов", icon: Handshake, color: "text-gold" },
  { value: "90%", label: "Проектов продолжают развитие", icon: TrendingUp, color: "text-teal" },
];

const Stats = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-20 md:py-28 bg-foreground overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-background mb-4">
            Цифры, которые говорят
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40, rotateX: 30 }}
              animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7, ease: "easeOut" }}
              className="relative text-center group"
            >
              {/* Vertical divider */}
              {i > 0 && (
                <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-16 bg-background/10" />
              )}
              
              <motion.div
                whileHover={{ scale: 1.1, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="inline-flex flex-col items-center"
              >
                <stat.icon className={`${stat.color} mb-3 opacity-70`} size={28} />
                <div className={`font-display text-3xl sm:text-4xl md:text-5xl font-bold text-background mb-2`}>
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-background/50 max-w-[160px]">
                  {stat.label}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-14 text-center max-w-2xl mx-auto"
        >
          <p className="text-background/60 text-base md:text-lg italic leading-relaxed">
            «Мы не делаем разовые акции — мы строим устойчивые проекты»
          </p>
          <p className="text-background/40 text-sm mt-3">
            Анастасия Митькина — президент фонда
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
