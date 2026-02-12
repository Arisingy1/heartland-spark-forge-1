import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, FileText, Camera, ArrowRight } from "lucide-react";

const newsItems = [
  {
    type: "Новость",
    icon: Calendar,
    date: "5 февраля 2026",
    title: "Открыт приём заявок на участие в арт-резиденции «Новый Горизонт»",
    excerpt: "Фонд приглашает художников и кураторов подать заявки на участие в летней арт-резиденции 2026.",
    color: "bg-primary",
  },
  {
    type: "Отчёт",
    icon: FileText,
    date: "28 января 2026",
    title: "Итоги программы «Второй шанс»: 187 выпускников за 2025 год",
    excerpt: "Публикуем подробный отчёт о результатах реабилитационной программы и планы на 2026 год.",
    color: "bg-secondary",
  },
  {
    type: "Медиа",
    icon: Camera,
    date: "15 января 2026",
    title: "Фотоотчёт с новогоднего благотворительного вечера",
    excerpt: "Более 300 гостей собрались на ежегодном благотворительном вечере фонда.",
    color: "bg-coral",
  },
];

const News = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="news" className="py-28 bg-background relative">
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
        >
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px flex-1 max-w-[60px] bg-coral" />
              <span className="text-sm font-semibold text-coral uppercase tracking-[0.2em]">Медиа</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Новости и события
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
            Все новости <ArrowRight size={16} />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {newsItems.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group relative bg-card rounded-3xl overflow-hidden border border-border/50 shadow-card hover:shadow-card-hover transition-all duration-500 cursor-pointer"
            >
              {/* Colored header area */}
              <div className={`${item.color} p-6 pb-12 relative`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <item.icon size={14} className="text-primary-foreground/80" />
                    <span className="text-xs font-bold text-primary-foreground/80 uppercase tracking-wider">{item.type}</span>
                  </div>
                  <span className="text-xs text-primary-foreground/60">{item.date}</span>
                </div>
              </div>

              {/* Content overlapping */}
              <div className="relative -mt-6 bg-card rounded-t-3xl p-6 pt-8">
                <h3 className="font-display text-lg font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.excerpt}</p>
                <div className="mt-4 flex items-center gap-2 text-primary text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Читать</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
