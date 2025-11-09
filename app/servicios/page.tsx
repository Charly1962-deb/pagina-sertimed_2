import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Sparkles, Activity, Stethoscope, Microscope, Wrench, CheckCircle2 } from "lucide-react"

export default function ServiciosPage() {
  const services = [
    {
      icon: Sparkles,
      title: "Medicina Estética",
      description: "Servicio técnico especializado para equipos de medicina estética y tratamientos corporales",
      equipment: [
        "Láser de depilación (Diodo, Alejandrita, Nd:YAG)",
        "Radiofrecuencia facial y corporal",
        "Cavitación ultrasónica",
        "IPL (Luz Pulsada Intensa)",
        "Criolipólisis",
        "Presoterapia",
        "Equipos de mesoterapia",
        "Dermapen y microagujas",
      ],
      color: "primary",
    },
    {
      icon: Activity,
      title: "Fisioterapia",
      description: "Mantenimiento y reparación de equipos de rehabilitación y terapia física",
      equipment: [
        "Ultrasonido terapéutico",
        "Electroestimuladores (TENS, EMS)",
        "Ondas de choque radiales y focales",
        "Magnetoterapia",
        "Láser terapéutico",
        "Diatermia",
        "Equipos de tracción",
        "Camillas eléctricas",
      ],
      color: "secondary",
    },
    {
      icon: Stethoscope,
      title: "Odontología",
      description: "Servicio técnico para equipos dentales y de diagnóstico oral",
      equipment: [
        "Unidades dentales completas",
        "Compresores dentales",
        "Autoclaves y esterilizadores",
        "Rayos X dentales",
        "Lámparas de fotocurado",
        "Amalgamadores",
        "Micromotores y piezas de mano",
        "Equipos de profilaxis",
      ],
      color: "primary",
    },
    {
      icon: Microscope,
      title: "Diagnóstico y Laboratorio",
      description: "Mantenimiento de equipos de diagnóstico clínico y análisis de laboratorio",
      equipment: [
        "Analizadores bioquímicos",
        "Hematología automatizada",
        "Centrífugas de laboratorio",
        "Microscopios",
        "Espectrofotómetros",
        "Baños María",
        "Incubadoras",
        "Equipos de electroforesis",
      ],
      color: "secondary",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Wrench className="h-16 w-16 mx-auto mb-6 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Nuestros Servicios</h1>
            <p className="text-xl text-muted-foreground">
              Servicio técnico especializado para equipos médicos en cuatro áreas principales
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className={`inline-flex p-4 bg-${service.color}/10 rounded-full mb-4 w-fit`}>
                      <Icon className={`h-8 w-8 text-${service.color}`} />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold mb-3">Equipos que reparamos:</h4>
                    <ul className="space-y-2">
                      {service.equipment.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">¿Qué Incluyen Nuestros Servicios?</h2>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">Diagnóstico Gratuito</h3>
                  <p className="text-sm text-muted-foreground">
                    Evaluación completa de su equipo sin costo para determinar la falla y el presupuesto de reparación
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">Repuestos Originales</h3>
                  <p className="text-sm text-muted-foreground">
                    Utilizamos únicamente repuestos originales o de la más alta calidad para garantizar durabilidad
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">Garantía de Servicio</h3>
                  <p className="text-sm text-muted-foreground">
                    Todos nuestros servicios incluyen garantía de 90 días en mano de obra y repuestos
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <Button size="lg" asChild>
                <Link href="/contacto">Solicitar Servicio Técnico</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
