import {useState} from 'react';
import { galleryImages } from '../../data/gallery';
import SectionTitle from '../ui/SectionTitle';

function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null)

  const openLightbox = (index) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)

  const showNext = () => {
    setSelectedIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const showPrev = () => {
    setSelectedIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <section id="gallery" className="scroll-mt-20 py-20 px-4 md:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          subtitle="Galería"
          title="Un vistazo a cada rincón"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-40 md:auto-rows-50 gap-3">
          {galleryImages.map((image, index) => (
            <button
              key={image.id}
              onClick={() => openLightbox(index)}
              className={`relative overflow-hidden rounded-xl group ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-100 flex items-center justify-center px-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            aria-label="Cerrar galería"
            className="absolute top-6 right-6 text-white text-3xl"
          >
            ✕
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); showPrev() }}
            aria-label="Imagen anterior"
            className="absolute left-4 md:left-8 text-white text-3xl"
          >
            ‹
          </button>

          <img
            src={galleryImages[selectedIndex].src}
            alt={galleryImages[selectedIndex].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[80vh] max-w-full rounded-lg"
          />

          <button
            onClick={(e) => { e.stopPropagation(); showNext() }}
            aria-label="Siguiente imagen"
            className="absolute right-4 md:right-8 text-white text-3xl"
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}

export default Gallery