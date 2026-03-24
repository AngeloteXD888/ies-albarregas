import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-stone-800 text-stone-300 py-8 sm:py-10 md:py-12 px-3 sm:px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Info del centro */}
          <div>
            <h4 className="text-white font-semibold text-base sm:text-lg mb-2 sm:mb-3">
              IES Albarregas
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed">
              Instituto de Educación Secundaria situado en Mérida, Extremadura.
              Formación de calidad para el futuro.
            </p>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-white font-semibold text-base sm:text-lg mb-2 sm:mb-3">Contacto</h4>
            <ul className="text-xs sm:text-sm space-y-1 sm:space-y-2">
              <li>Mérida, Badajoz, Extremadura</li>
              <li>924 00 00 00</li>
              <li>ies.albarregas@edu.juntaex.es</li>
            </ul>
          </div>

          {/* Acción */}
          <div>
            <h4 className="text-white font-semibold text-base sm:text-lg mb-2 sm:mb-3">
              ¿Te interesa?
            </h4>
            <p className="text-xs sm:text-sm mb-3 sm:mb-4">
              Ponte en contacto con nosotros y te informamos de todo.
            </p>
            <Button variant="secondary" size="sm">
              Contactar ahora
            </Button>
          </div>
        </div>

        <Separator className="bg-stone-600 mb-4 sm:mb-6" />

        <p className="text-center text-xs sm:text-xs text-stone-500">
          © {new Date().getFullYear()} IES Albarregas · Mérida, Extremadura
        </p>
      </div>
    </footer>
  );
}