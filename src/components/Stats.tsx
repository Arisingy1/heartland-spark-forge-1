import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Users, MapPin, CalendarDays } from "lucide-react";

const stats = [
  { value: "120+", label: "Реализованных проектов", icon: Target, color: "text-primary" },
  { value: "5 000+", label: "Участников", icon: Users, color: "text-secondary" },
  { value: "15", label: "Регионов", icon: MapPin, color: "text-coral" },
  { value: "50+", label: "Событий в год", icon: CalendarDays, color: "text-gold" },
];

const Stats = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-20 bg-foreground overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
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
                <div className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold text-background mb-2`}>
                  {stat.value}
                </div>
                <div className="text-sm text-background/50 max-w-[140px]">
                  {stat.label}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
