import { Award, Heart, Shield } from "lucide-react"

export function AboutUs() {
  return (
    <section id="tentang" className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1489971909789-264f379462f4?w=600&h=700&fit=crop"
                alt="Tentang BALL Collection"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-secondary/20 rounded-full blur-2xl" />
          </div>

          {/* Content Side */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                Tentang BALL Collection
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Kami adalah supplier ball thrift yang berdedikasi untuk menyediakan karung baju berkualitas dengan harga bersahabat untuk pebisnis thrifting. 
                Dengan pengalaman bertahun-tahun, kami memahami kebutuhan Anda akan ball dengan isi beragam dan berkualitas.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Visi Kami
              </h3>
              <p className="text-muted-foreground">
                Menyediakan ball thrift berkualitas dengan isi beragam (baju, topi, jaket, dress) dan harga kompetitif untuk mendukung kesuksesan bisnis thrifting Anda.
              </p>
            </div>

            {/* Values */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="flex flex-col items-center text-center p-4 bg-card rounded-xl border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-1">Kualitas</h4>
                <p className="text-sm text-muted-foreground">Produk terpilih dengan standar tinggi</p>
              </div>

              <div className="flex flex-col items-center text-center p-4 bg-card rounded-xl border border-border">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-3">
                  <Award className="w-6 h-6 text-secondary" />
                </div>
                <h4 className="font-semibold text-foreground mb-1">Garansi</h4>
                <p className="text-sm text-muted-foreground">Jaminan kepuasan pelanggan</p>
              </div>

              <div className="flex flex-col items-center text-center p-4 bg-card rounded-xl border border-border">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-3">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-semibold text-foreground mb-1">Kepercayaan</h4>
                <p className="text-sm text-muted-foreground">Transaksi aman dan terpercaya</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
