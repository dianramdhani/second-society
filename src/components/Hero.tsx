import { ArrowRight, Phone } from "lucide-react"

interface HeroProps {
  onContactClick?: () => void
}

export function Hero({ onContactClick }: HeroProps) {
  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight">
              BALL Berkualitas untuk{" "}
              <span className="text-primary">Bisnis Thrift</span>
              -mu
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
              Temukan koleksi ball thrift terbaru dengan harga promo dan garansi. 
              Isi ball beragam: baju, topi, jaket, dan fashion items lainnya untuk pebisnis thrifting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#koleksi"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 cursor-pointer group"
              >
                Lihat Koleksi
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault()
                  onContactClick?.()
                }}
                className="inline-flex items-center justify-center gap-2 bg-secondary/30 text-secondary-foreground border-2 border-secondary px-8 py-3.5 rounded-lg font-semibold hover:bg-secondary/50 transition-all duration-200 cursor-pointer"
              >
                <Phone className="w-5 h-5" />
                Hubungi Admin
              </a>
            </div>
          </div>

          {/* Hero Image - Thrift Bale/Clothing Bundle */}
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&h=600&fit=crop"
                alt="BALL Collection - Karung Thrift Clothing"
                className="w-full h-auto object-cover"
                loading="eager"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
