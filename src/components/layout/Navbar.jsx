import { useState } from 'react'

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { label: 'Inicio', href: '#hero' },
        { label: 'La Propiedad', href: '#about' },
        { label: 'La Casa', href: '#spaces' },
        { label: 'Galería', href: '#gallery' },
        { label: 'Contacto', href: '#contact' },
        { label: 'Testimonios', href: '#testimonials' },
        { label: 'Actividades Cercanas', href: '#nearby' }
    ]
    return (
        <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-sm shadow-sm z-50">
            <nav className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">

                {/* Logo / Nombre */}
                <a href="#hero" className="text-xl md:text-2xl font-bold text-olive-900">
                    Quinta Don Ignacio
                </a>

                {/* Links - Desktop */}
                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="text-gray-700 hover:text-olive-700 transition-colors"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Botón hamburguesa - Mobile */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden text-gray-700"
                    aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? '✕' : '☰'}
                </button>
            </nav>

            {/* Menú Mobile desplegable */}
            {isMenuOpen && (
                <ul className="md:hidden flex flex-col gap-4 px-4 pb-6 bg-white">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="block text-gray-700 hover:text-olive-700 transition-colors"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    )
}

export default Navbar