import heroImg from '../../assets/images/hero.webp'


function Hero() {
    return (
        <section
            id="hero"
            className="relative h-dvh w-full flex items-center justify-center"
        >
            {/* Imagen de fondo */}
            <img
                src={heroImg}
                alt="Vista exterior de la casa vacacional rodeada de naturaleza"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay oscuro para que el texto sea legible */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Contenido */}
            <div className="relative z-10 text-center px-4 max-w-3xl">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                    Tu refugio de tranquilidad
                </h1>
                <p className="text-lg md:text-xl text-white/90 mb-8">
                    Una casa pensada para desconectar, rodeada de naturaleza y confort.
                </p>
                <a
                href="#contact"
                className="inline-block bg-olive-500 hover:bg-olive-700 text-white px-8 py-3 rounded-full text-lg font-medium transition-colors"
                 >
                Consultar disponibilidad
            </a>
        </div>
    </section >
  )
}

export default Hero