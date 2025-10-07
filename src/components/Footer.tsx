import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-6 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="p-2 rounded-full bg-background hover:bg-background/90 transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5 text-foreground" />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-background hover:bg-background/90 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5 text-foreground" />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-background hover:bg-background/90 transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5 text-foreground" />
            </a>
          </div>

          {/* Footer Text */}
          <p className="text-sm">Página de Exemplo do Front-End</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
