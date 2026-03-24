import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

const stats = [
  { value: "+800", label: "Alumnos matriculados" },
  { value: "15+", label: "Ciclos formativos" },
  { value: "30+", label: "Años de historia" },
  { value: "95%", label: "Tasa de empleabilidad" },
];

const ciclos = [
  "Administración y Finanzas",
  "Desarrollo de Aplicaciones Web",
  "Electromecánica de Vehículos",
  "Atención Sociosanitaria",
  "Instalaciones Eléctricas",
  "Diseño y Producción Gráfica",
];

export default function Gallery() {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-3 sm:px-4 md:px-6 bg-stone-50">
      <div className="max-w-5xl mx-auto">

        {/* Estadísticas */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-stone-800 mb-2 sm:mb-3">
            El Acueducto de los Milagros, nuestro símbolo
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm md:text-base max-w-2xl mx-auto">
            El Acueducto romano de los Milagros es uno de los monumentos más
            representativos de Mérida. En el IES Albarregas lo llevamos con
            orgullo como emblema de nuestra identidad.
          </p>
        </div>

        {/* Tarjetas de estadísticas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-12 sm:mb-16">
          {stats.map((s) => (
            <Card key={s.label} className="text-center">
              <CardContent className="pt-4 sm:pt-6">
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-sky-600 mb-1">{s.value}</p>
                <p className="text-xs sm:text-sm text-stone-500">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Ciclos formativos */}
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-semibold text-stone-700 mb-4 sm:mb-6">
            Oferta Educativa
          </h3>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {ciclos.map((c) => (
              <Badge
                key={c}
                variant="secondary"
                className="text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-2 rounded-full"
              >
                {c}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}