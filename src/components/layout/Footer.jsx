import { FaWhatsapp, FaEnvelope, FaInstagram } from 'react-icons/fa'

const quickLinks = [
    { label: 'Inicio', href: '#hero' },
    { label: 'La Propiedad', href: '#about' },
    { label: 'La Casa', href: '#spaces' },
    { label: 'Contacto', href: '#contact' },
]

function Footer() {
    const currentYear = new Date().getFullYear()

    return (
    <footer className="bg-olive-900 text-white py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-10">

        <div>
          <h3 className="text-xl font-bold mb-3">Quinta Don Ignacio</h3>
          <p className="text-olive-100 text-sm">
            Tu refugio de tranquilidad, rodeado de naturaleza.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Navegación</h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a>
                  href={link.href}
                  className="text-olive-100 hover:text-white text-sm transition-colors"
                <a/>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Contacto</h4>
          <div className="flex flex-col gap-2 text-sm text-olive-100">
            <a href="https://wa.me/50689762059" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
              <FaWhatsapp /> +506 8976 2059
            </a>
            <a href="mailto:quintadonignacio@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <FaEnvelope /> quintadonignacio@gmail.com
            </a>
            <a href="https://instagram.com/quintadonignacio" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
              <FaInstagram /> @QuintaDonIgnacio
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-olive-700 mt-10 pt-6 text-center text-olive-100 text-sm">
        © {currentYear} Quinta Don Ignacio. Todos los derechos reservados.
      </div>
    </footer >
  )
}

export default Footer