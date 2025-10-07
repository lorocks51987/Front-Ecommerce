import { Link } from 'react-router-dom';
import { ShoppingBag, Package, Plus } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground">
                Bem-vindo à{' '}
                <span className="text-primary">CLOTHING E-COMMERCE</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Descubra as melhores tendências em moda masculina com qualidade e estilo
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button asChild size="lg" className="gap-2">
                  <Link to="/products">
                    <ShoppingBag className="h-5 w-5" />
                    Ver Produtos
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="gap-2">
                  <Link to="/admin/create-product">
                    <Plus className="h-5 w-5" />
                    Cadastrar Produto
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-4 p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <ShoppingBag className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Amplo Catálogo</h3>
                <p className="text-muted-foreground">
                  Variedade de produtos de alta qualidade para todos os estilos
                </p>
              </div>

              <div className="text-center space-y-4 p-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <Package className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Entrega Rápida</h3>
                <p className="text-muted-foreground">
                  Receba seus produtos com segurança e agilidade
                </p>
              </div>

              <div className="text-center space-y-4 p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Plus className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Fácil Gestão</h3>
                <p className="text-muted-foreground">
                  Sistema completo para gerenciar seu catálogo de produtos
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
