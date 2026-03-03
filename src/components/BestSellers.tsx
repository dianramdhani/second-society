import { ProductCard, type Product } from "./ProductCard"

const ADMIN_PHONE = "6281234567890"

const bestSellers: Product[] = [
  {
    id: "1",
    name: "Ball Vintage Mix - 100kg",
    price: "Rp 2.500.000",
    originalPrice: "Rp 3.000.000",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=400&fit=crop",
    badge: "Terlaris",
  },
  {
    id: "2",
    name: "Ball Premium Jacket - 80kg",
    price: "Rp 3.200.000",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=400&fit=crop",
    badge: "Best Seller",
  },
  {
    id: "3",
    name: "Ball T-Shirt Mix - 50kg",
    price: "Rp 1.250.000",
    originalPrice: "Rp 1.500.000",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    badge: "Promo",
  },
  {
    id: "4",
    name: "Ball Branded Collection - 120kg",
    price: "Rp 4.500.000",
    image: "https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=400&h=400&fit=crop",
  },
]

export function BestSellers() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Koleksi Terlaris
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pilihan ball thrift paling favorit dengan kualitas terbaik dan harga kompetitif
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              adminPhone={ADMIN_PHONE}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
