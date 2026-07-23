import SectionTitle from '../ui/SectionTitle'

function LocationMap() {
    return (
        <section id="location" className="scroll-mt-20 py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <SectionTitle  subtitle="Ubicación">
            Ubicación
          </SectionTitle >
          <SectionTitle subtitle="Cómo llegar">
            Cómo llegar
          </SectionTitle >
        </div>

        <div className="rounded-2xl overflow-hidden shadow-sm aspect-video w-full">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3924.432528384415!2d-83.91055039999999!3d10.387180099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa0a300259c3e5d%3A0x52ce739ce88787fb!2sQuinta%20Don%20Ignacio!5e0!3m2!1ses-419!2scr!4v1784765341003!5m2!1ses-419!2scr"
            title="Ubicación de Quinta Don Ignacio"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}

export default LocationMap