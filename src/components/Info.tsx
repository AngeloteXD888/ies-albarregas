import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const features = [
  {
    icon: "🏛️",
    title: "Historia y Patrimonio",
    description:
      "Situado en Mérida, ciudad declarada Patrimonio de la Humanidad. Nuestros alumnos aprenden rodeados de historia romana.",
  },
  {
    icon: "🎓",
    title: "Formación Profesional",
    description:
      "Ofrecemos ciclos formativos de grado medio y superior en múltiples familias profesionales adaptadas al mercado laboral.",
  },
  {
    icon: "💻",
    title: "Tecnología e Innovación",
    description:
      "Aulas modernas equipadas con tecnología de última generación para preparar a los alumnos del futuro.",
  },
  {
    icon: "🌿",
    title: "Entorno Natural",
    description:
      "Junto al río Albarregas, el centro ofrece un entorno tranquilo y natural ideal para el aprendizaje.",
  },
];

export default function Info() {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-3 sm:px-4 md:px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Título */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-stone-800 mb-2 sm:mb-3">
            ¿Por qué elegir el IES Albarregas?
          </h2>
          <p className="text-stone-500 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Un instituto comprometido con la excelencia educativa en el corazón
            de Extremadura.
          </p>
          <Separator className="mt-8 max-w-xs mx-auto" />
        </div>

        {/* Tarjetas de características */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((f) => (
            <Card key={f.title} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <span className="text-3xl">{f.icon}</span>
                  {f.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-stone-500">{f.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}