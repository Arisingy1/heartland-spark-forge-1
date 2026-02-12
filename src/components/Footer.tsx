import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground border-t border-background/10">
    <div className="container mx-auto px-4">
      {/* Main footer */}
      <div className="py-12 grid md:grid-cols-3 gap-8 items-center">
        <div>
          <div className="font-display text-2xl font-bold text-background mb-2">
            Фонд<span className="text-primary">Созидания</span>
          </div>
          <p className="text-background/40 text-sm">
            Объединяем людей для создания значимых перемен
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {[
            { label: "О фонде", href: "#about" },
            { label: "Проекты", href: "#projects" },
            { label: "Партнёрам", href: "#partners" },
            { label: "Новости", href: "#news" },
            { label: "Контакты", href: "#contacts" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-background/40 hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="text-right">
          <div className="flex items-center justify-end gap-3 mb-2">
            {["Telegram", "VK", "YouTube"].map((s) => (
              <a key={s} href="#" className="text-xs text-background/30 hover:text-primary transition-colors">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/10 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-background/30 text-xs">
          © 2026 Благотворительный фонд «Созидание». Все права защищены.
        </p>
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex items-center gap-1 text-xs text-background/30"
        >
          Сделано с <Heart size={12} className="text-coral" /> для людей
        </motion.div>
      </div>
    </div>
  </footer>
);

export default Footer;
