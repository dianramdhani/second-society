import { Phone, Sparkles } from "lucide-react"

export function PromoSpesial() {
  const adminPhone = "6281234567890"
  const waMessage = encodeURIComponent(
    "Halo, saya tertarik dengan promo Ramadan Sale ball thrift. Apakah masih tersedia?"
  )
  const waLink = `https://wa.me/${adminPhone}?text=${waMessage}`

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-secondary shadow-2xl">
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 grid md:grid-cols-2 gap-8 p-8 md:p-12 lg:p-16">
            {/* Text Content */}
            <div className="space-y-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full w-fit">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold text-sm">Promo Terbatas</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white">
                Ramadan Sale
              </h2>
              <p className="text-white/90 text-lg md:text-xl">
                Diskon 15% untuk pembelian 2 ball atau lebih! Promo spesial untuk menyambut bulan Ramadan.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3.5 rounded-lg font-semibold hover:bg-white/90 transition-all duration-200 cursor-pointer"
                >
                  <Phone className="w-5 h-5" />
                  Tanya Promo Ini
                </a>
                <a
                  href="#koleksi"
                  className="inline-flex items-center gap-2 bg-white/20 text-white border-2 border-white px-8 py-3.5 rounded-lg font-semibold hover:bg-white/30 transition-all duration-200 cursor-pointer"
                >
                  Lihat Koleksi
                </a>
              </div>
            </div>

            {/* Promo Image */}
            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square">
                <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl" />
                <img
                  src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500&h=500&fit=crop"
                  alt="Promo Ramadan - Ball Thrift Clothing"
                  className="relative z-10 w-full h-full object-cover rounded-2xl shadow-2xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
