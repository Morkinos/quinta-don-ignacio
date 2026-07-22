import aboutImg from '../../assets/images/about.jpg'
import SectionTitle from '../ui/SectionTitle'

function About() {
    return (
        <section id="about" className="scroll-mt-20 py-20 px-4 md:px-8">
            <div className="max-w-6xl mx-auto">
                <SectionTitle
                    subtitle="Conocé la casa"
                    title="Un espacio pensado para desconectar"
                    description="Rodeada de naturaleza, esta propiedad combina diseño moderno y comodidades pensadas para que tu estadía sea inolvidable."
                />

                <div className="grid md:grid-cols-2 gap-10 items-center">
                    <img
                        src={aboutImg}
                        alt="Interior acogedor de la casa vacacional"
                        className="rounded-2xl w-full h-80 md:h-full object-cover"
                    />

                    <div className="space-y-4 text-gray-700">
                        <p>
                            *Cambiar*
                            Ubicada en un entorno tranquilo, la casa cuenta con espacios
                            amplios y luminosos, diseñados para que cada momento se
                            disfrute al máximo, ya sea en familia, en pareja o con amigos.
                        </p>
                        <p>
                            Cada rincón fue pensado para brindar confort: desde una cocina
                            totalmente equipada hasta áreas exteriores ideales para
                            relajarse y disfrutar del paisaje.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default About