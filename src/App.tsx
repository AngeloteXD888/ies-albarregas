import Hero from "./components/Hero";
import Info from "./components/Info";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="min-h-screen bg-stone-50 font-sans">
      <Hero />
      <Info />
      <Gallery />
      <Footer />
    </main>
  );
}