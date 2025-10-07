import { Search, ShoppingCart, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { MeasurementsDialog } from '@/components/MeasurementsDialog';

const Header = () => {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-foreground">CLOTHING</span>
            <span className="text-2xl font-bold text-primary">E-COMMERCE</span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar Produtos..."
                className="pl-10 bg-background"
              />
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <MeasurementsDialog />
            <button className="p-2 rounded-full bg-foreground hover:bg-foreground/90 transition-colors">
              <ShoppingCart className="h-5 w-5 text-background" />
            </button>
            <button className="p-2 rounded-full bg-foreground hover:bg-foreground/90 transition-colors">
              <User className="h-5 w-5 text-background" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-8 h-12 bg-secondary px-4 -mx-4">
          <Link to="/" className="text-foreground hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/products" className="text-foreground hover:text-primary transition-colors">
            Produtos
          </Link>
          <Link to="/contact" className="text-foreground hover:text-primary transition-colors">
            Contato
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
