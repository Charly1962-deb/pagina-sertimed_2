import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Wrench, Target, Users, Award, ArrowRight, Stethoscope, Sparkles, Activity, Microscope } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Servicio Técnico Especializado en Equipo Médico
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Reparación, mantenimiento y venta de equipos médicos para medicina estética, fisioterapia, odontología y
              diagnóstico
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/servicios">
                  Ver Servicios <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contacto">Contactar</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Quiénes Somos</h2>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Target className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-2">Nuestra Misión</h3>
                      <p className="text-muted-foreground">
                        Proporcionar servicios técnicos de excelencia para equipos médicos, garantizando su óptimo
                        funcionamiento y prolongando su vida útil mediante mantenimiento preventivo y correctivo
                        especializado.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-secondary/10 rounded-lg">
                      <Award className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-2">Nuestra Visión</h3>
                      <p className="text-muted-foreground">
                        Ser la empresa líder en Guatemala en servicios técnicos para equipos médicos, reconocida por
                        nuestra calidad, confiabilidad y compromiso con la salud de nuestros clientes.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-muted/50">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-3">Acerca de SertiMed</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      SertiMed es una empresa guatemalteca especializada en el servicio técnico, mantenimiento y
                      comercialización de equipos médicos. Con más de 10 años de experiencia, nos hemos consolidado como
                      un referente en el sector de la salud, ofreciendo soluciones integrales para clínicas, hospitales
                      y profesionales de la medicina estética, fisioterapia, odontología y diagnóstico. Nuestro equipo
                      de técnicos certificados garantiza la máxima calidad en cada servicio, utilizando repuestos
                      originales y tecnología de punta.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros Servicios</h2>
            <p className="text-xl text-muted-foreground">
              Especialistas en cuatro áreas principales de equipos médicos
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="inline-flex p-4 bg-primary/10 rounded-full mb-4">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Medicina Estética</h3>
                <p className="text-sm text-muted-foreground">Láser, radiofrecuencia, cavitación y más</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="inline-flex p-4 bg-secondary/10 rounded-full mb-4">
                  <Activity className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Fisioterapia</h3>
                <p className="text-sm text-muted-foreground">Ultrasonido, electroestimulación, ondas de choque</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="inline-flex p-4 bg-primary/10 rounded-full mb-4">
                  <Stethoscope className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Odontología</h3>
                <p className="text-sm text-muted-foreground">Equipos dentales y de diagnóstico oral</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="inline-flex p-4 bg-secondary/10 rounded-full mb-4">
                  <Microscope className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Diagnóstico</h3>
                <p className="text-sm text-muted-foreground">Equipos de laboratorio y análisis clínico</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/servicios">
                Ver Todos los Servicios <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Wrench className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Necesita reparación o mantenimiento?</h2>
            <p className="text-xl mb-8 opacity-90">
              Contáctenos hoy y reciba una evaluación gratuita de su equipo médico
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contacto">Solicitar Servicio</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
