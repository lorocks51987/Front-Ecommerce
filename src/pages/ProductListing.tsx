import { useState, useEffect } from 'react';
import { Grid3x3, List, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { getProducts, Product } from '@/services/api';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const ProductListing = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Carregando produtos...</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-muted-foreground mb-6">
          <span>Página Inicial</span>
          <span className="mx-2">/</span>
          <span>Roupa Masculina</span>
          <span className="mx-2">/</span>
          <span className="text-foreground">Camisas Masculina</span>
        </nav>

        {/* Page Title */}
        <h1 className="text-3xl font-bold text-foreground mb-8">Camisas Masculina</h1>

        {/* Filters and Controls */}
        <div className="bg-card border-y border-border py-4 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Product Count */}
            <p className="text-sm text-muted-foreground">
              {products.length} produtos encontrados
            </p>

            <div className="flex items-center gap-4">
              {/* Sort Dropdown */}
              <Select defaultValue="recommended">
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="ordenar por:" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recommended">Recomendado</SelectItem>
                  <SelectItem value="price-asc">Menor Preço</SelectItem>
                  <SelectItem value="price-desc">Maior Preço</SelectItem>
                  <SelectItem value="newest">Mais Recente</SelectItem>
                </SelectContent>
              </Select>

              {/* View Toggle */}
              <div className="flex items-center gap-2 bg-foreground rounded-md p-1">
                <Button
                  size="sm"
                  variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                  className="h-8 px-3"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3x3 className="h-4 w-4 text-background" />
                  <span className="ml-2 text-background text-xs">Grid</span>
                </Button>
                <Button
                  size="sm"
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                  className="h-8 px-3"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4 text-background" />
                  <span className="ml-2 text-background text-xs">List</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className={`grid gap-6 mb-12 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <div className="flex gap-2">
            {[1, 2, 3].map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'outline'}
                size="icon"
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            ))}
            <span className="flex items-center px-2">...</span>
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPage(p => p + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductListing;
