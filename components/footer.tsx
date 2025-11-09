import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-10 w-10">
                <Image src="/images/design-mode/logoST.png" alt="SertiMed Logo" fill className="object-contain" />
              </div>
              <div className="relative h-6 w-24">
                <Image src="/images/design-mode/SERTIMED1.png" alt="SERTIMED" fill className="object-contain" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Servicio técnico especializado en equipo médico</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/servicios" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link
                  href="/productos-consumo"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Productos
                </Link>
              </li>
              <li>
                <Link href="/equipos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Equipos
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/colaboradores"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Colaboradores
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Servicios</h3>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">Medicina Estética</li>
              <li className="text-sm text-muted-foreground">Fisioterapia</li>
              <li className="text-sm text-muted-foreground">Odontología</li>
              <li className="text-sm text-muted-foreground">Diagnóstico y Análisis</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+502 3223 5950</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>carlosramirezjuarez2099@gmail.com</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Guatemala, Guatemala, Zona 10</span>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/serti.med?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                  <span>@serti.med</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SertiMed. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
