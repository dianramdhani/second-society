import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { BestSellers } from "./components/BestSellers"
import { PromoSpesial } from "./components/PromoSpesial"
import { NewArrivals } from "./components/NewArrivals"
import { AboutUs } from "./components/AboutUs"
import { Footer } from "./components/Footer"

function App() {
  const handleContactClick = () => {
    // Smooth scroll to footer/contact section
    const contactSection = document.getElementById("kontak")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onContactClick={handleContactClick} />
      <main>
        <Hero onContactClick={handleContactClick} />
        <BestSellers />
        <PromoSpesial />
        <NewArrivals />
        <AboutUs />
      </main>
      <Footer />
    </div>
  )
}

export default App
