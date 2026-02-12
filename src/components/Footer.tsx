const Footer = () => (
  <footer className="bg-foreground py-10">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display text-xl font-bold text-background">
          Фонд<span className="text-primary">Созидания</span>
        </div>
        <p className="text-background/50 text-sm text-center">
          © 2026 Благотворительный фонд «Созидание». Все права защищены.
        </p>
        <div className="flex gap-4 text-sm text-background/50">
          <a href="#about" className="hover:text-primary transition-colors">О фонде</a>
          <a href="#contacts" className="hover:text-primary transition-colors">Контакты</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
