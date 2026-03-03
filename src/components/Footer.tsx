import { Phone, Instagram, MapPin, Clock, Mail } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="kontak" className="bg-card/80 text-foreground border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-lg">B</span>
              </div>
              <span className="font-heading font-bold text-xl text-foreground">BALL Collection</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Penyedia bola berkualitas untuk pebisnis thrifting. Kualitas, garansi, dan kepercayaan adalah prioritas kami.
            </p>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-foreground">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <a href="tel:+6281234567890" className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  +62 812-3456-7890
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <a href="mailto:info@ballcollection.com" className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  info@ballcollection.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Instagram className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <a href="https://instagram.com/ballcollection" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  @ballcollection
                </a>
              </li>
            </ul>
          </div>

          {/* Jam Operasional */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-foreground">Jam Operasional</h3>
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-muted-foreground">
                  <p>Senin - Jumat</p>
                  <p className="text-foreground">08:00 - 20:00 WIB</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5" />
                <div className="text-muted-foreground">
                  <p>Sabtu - Minggu</p>
                  <p className="text-foreground">09:00 - 18:00 WIB</p>
                </div>
              </div>
            </div>
          </div>

          {/* Lokasi */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-foreground">Lokasi</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-muted-foreground">
                  Jakarta, Indonesia
                </p>
              </div>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors duration-200 cursor-pointer text-sm"
              >
                <Phone className="w-4 h-4" />
                Hubungi Kami
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              © {currentYear} BALL Collection. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors cursor-pointer">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors cursor-pointer">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
