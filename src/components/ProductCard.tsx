import { Phone } from "lucide-react"

export interface Product {
  id: string
  name: string
  price: string
  originalPrice?: string
  image: string
  badge?: string
}

interface ProductCardProps {
  product: Product
  adminPhone: string
}

export function ProductCard({ product, adminPhone }: ProductCardProps) {
  const waMessage = encodeURIComponent(
    `Halo, saya tertarik dengan ${product.name}. Apakah masih tersedia?`
  )
  const waLink = `https://wa.me/${adminPhone}?text=${waMessage}`

  return (
    <div className="group bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-all duration-300">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {product.badge && (
          <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
            {product.badge}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <h3 className="font-heading font-semibold text-lg text-foreground line-clamp-1">
          {product.name}
        </h3>

        <div className="flex items-center gap-2">
          <span className="text-primary font-bold text-lg">{product.price}</span>
          {product.originalPrice && (
            <span className="text-muted-foreground text-sm line-through">
              {product.originalPrice}
            </span>
          )}
        </div>

        {/* WhatsApp Button */}
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full bg-secondary/30 text-secondary-foreground border border-secondary px-4 py-2.5 rounded-lg font-medium hover:bg-secondary/50 transition-all duration-200 cursor-pointer text-sm"
        >
          <Phone className="w-4 h-4" />
          Tanya via WA
        </a>
      </div>
    </div>
  )
}
