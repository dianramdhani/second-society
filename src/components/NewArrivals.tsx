import { ProductCard, type Product } from "./ProductCard"

const ADMIN_PHONE = "6281234567890"

const newarrivals: Product[] = [
  {
    id: "5",
    name: "Ball Korean Style - 60kg",
    price: "Rp 2.800.000",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=400&fit=crop",
    badge: "Baru",
  },
  {
    id: "6",
    name: "Ball Hoodie & Sweater - 70kg",
    price: "Rp 3.100.000",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=400&fit=crop",
    badge: "New Arrival",
  },
  {
    id: "7",
    name: "Ball Dress & Skirt - 55kg",
    price: "Rp 2.200.000",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop",
    badge: "Fresh Stock",
  },
  {
    id: "8",
    name: "Ball Jeans Premium - 90kg",
    price: "Rp 3.500.000",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop",
  },
]

export function NewArrivals() {
  return (
    <section id="koleksi" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Koleksi Terbaru
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Produk ball thrift terbaru yang baru saja datang di BALL Collection
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newarrivals.map((product) => (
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
