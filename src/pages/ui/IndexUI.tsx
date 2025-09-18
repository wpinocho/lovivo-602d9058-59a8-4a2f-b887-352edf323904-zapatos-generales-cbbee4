import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { CollectionCard } from '@/components/CollectionCard';
import { FloatingCart } from '@/components/FloatingCart';
import { EcommerceTemplate } from '@/templates/EcommerceTemplate';
import type { UseIndexLogicReturn } from '@/components/headless/HeadlessIndex';

/**
 * EDITABLE UI - IndexUI
 * 
 * Interfaz completamente editable para la página principal de la tienda de calzado.
 */

interface IndexUIProps {
  logic: UseIndexLogicReturn;
}

export const IndexUI = ({ logic }: IndexUIProps) => {
  const {
    collections,
    blogs,
    loading,
    loadingCollections,
    loadingBlogs,
    searchTerm,
    selectedCollectionId,
    filteredProducts,
    setSearchTerm,
    handleViewCollectionProducts,
    handleShowAllProducts,
  } = logic;

  return (
    <EcommerceTemplate 
      showCart={true}
    >
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Encuentra tu
              <span className="block accent-gradient bg-clip-text text-transparent">
                Calzado Perfecto
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Descubre nuestra colección exclusiva de zapatos deportivos, formales y casuales. 
              Calidad premium y estilo único para cada ocasión.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative mb-8">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input 
                type="text" 
                placeholder="Buscar zapatos..." 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
                className="pl-12 py-3 bg-white/10 border-white/20 text-white placeholder:text-gray-300 backdrop-blur-sm"
              />
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4" />
                <span>Envío Gratis</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>Garantía de Calidad</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                <span>30 días de devolución</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-current" />
                <span>+10,000 clientes satisfechos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      {!loadingCollections && collections.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Nuestras Colecciones
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Explora nuestras categorías cuidadosamente seleccionadas para encontrar 
                el calzado perfecto para cada momento de tu vida.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {collections.map((collection) => (
                <div key={collection.id} className="shoe-card-hover">
                  <CollectionCard 
                    collection={collection} 
                    onViewProducts={handleViewCollectionProducts} 
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {selectedCollectionId 
                  ? `${collections.find(c => c.id === selectedCollectionId)?.name || 'Colección'}` 
                  : 'Productos Destacados'
                }
              </h2>
              <p className="text-muted-foreground">
                {selectedCollectionId 
                  ? 'Productos seleccionados de esta colección'
                  : 'Los zapatos más populares de nuestra tienda'
                }
              </p>
            </div>
            {selectedCollectionId && (
              <Button 
                variant="outline" 
                onClick={handleShowAllProducts}
                className="hidden md:flex"
              >
                Ver Todos los Productos
              </Button>
            )}
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-muted rounded-lg h-96 animate-pulse"></div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="shoe-card-hover">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {searchTerm ? 'No encontramos productos' : 'No hay productos disponibles'}
                </h3>
                <p className="text-muted-foreground">
                  {searchTerm 
                    ? 'Intenta con otros términos de búsqueda o explora nuestras colecciones.' 
                    : 'Pronto tendremos nuevos productos disponibles.'
                  }
                </p>
                {searchTerm && (
                  <Button 
                    variant="outline" 
                    onClick={() => setSearchTerm('')}
                    className="mt-4"
                  >
                    Limpiar búsqueda
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* Mobile "Ver Todos" button */}
          {selectedCollectionId && (
            <div className="mt-8 text-center md:hidden">
              <Button 
                variant="outline" 
                onClick={handleShowAllProducts}
                className="w-full sm:w-auto"
              >
                Ver Todos los Productos
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              ¿Por qué elegirnos?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Somos más que una tienda de zapatos. Somos tu socio en estilo y comodidad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 accent-gradient rounded-full flex items-center justify-center">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Envío Gratis</h3>
              <p className="text-muted-foreground text-sm">
                Envío gratuito en compras superiores a $150.000
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 accent-gradient rounded-full flex items-center justify-center">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Calidad Garantizada</h3>
              <p className="text-muted-foreground text-sm">
                Solo trabajamos con las mejores marcas y materiales
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 accent-gradient rounded-full flex items-center justify-center">
                <RotateCcw className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Devoluciones Fáciles</h3>
              <p className="text-muted-foreground text-sm">
                30 días para cambios y devoluciones sin complicaciones
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 accent-gradient rounded-full flex items-center justify-center">
                <Star className="h-8 w-8 text-white fill-current" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Atención Premium</h3>
              <p className="text-muted-foreground text-sm">
                Asesoramiento personalizado para encontrar tu talla perfecta
              </p>
            </div>
          </div>
        </div>
      </section>

      <FloatingCart />
    </EcommerceTemplate>
  );
};