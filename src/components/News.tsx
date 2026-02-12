import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, FileText, Camera } from "lucide-react";

const newsItems = [
  {
    type: "Новость",
    icon: Calendar,
    date: "5 февраля 2026",
    title: "Открыт приём заявок на участие в арт-резиденции «Новый Горизонт»",
    excerpt: "Фонд приглашает художников и кураторов подать заявки на участие в летней арт-резиденции 2026.",
  },
  {
    type: "Отчёт",
    icon: FileText,
    date: "28 января 2026",
    title: "Итоги программы «Второй шанс»: 187 выпускников за 2025 год",
    excerpt: "Публикуем подробный отчёт о результатах реабилитационной программы и планы на 2026 год.",
  },
  {
    type: "Медиа",
    icon: Camera,
    date: "15 января 2026",
    title: "Фотоотчёт с новогоднего благотворительного вечера",
    excerpt: "Более 300 гостей собрались на ежегодном благотворительном вечере фонда.",
  },
];

const News = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="news" className="py-24 bg-warm">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Новости и медиа
          </h2>
          <p className="text-muted-foreground text-lg">
            Следите за жизнью фонда и нашими проектами.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {newsItems.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow group cursor-pointer"
            >
              <div className="h-2 bg-gradient-accent" />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <item.icon size={14} className="text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase">{item.type}</span>
                  <span className="text-xs text-muted-foreground ml-auto">{item.date}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.excerpt}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
