import { nearbyPlaces } from '../../data/nearby'
import SectionTitle from '../ui/SectionTitle'
import PlaceCard from '../ui/PlaceCard'

function Nearby() {
    return (
         <section id="nearby" className="scroll-mt-20 py-20 px-4 md:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          subtitle="Alrededores"
          title="Qué hacer cerca de la Quinta"
          description="Todo lo que necesitás para completar tu escapada está a minutos de distancia."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {nearbyPlaces.map((place) => (
            <PlaceCard
              key={place.id}
              name={place.name}
              image={place.image}
              distance={place.distance}
              description={place.description}
            />
          ))}
        </div>
      </div>
    </section>
    )
}
export default Nearby