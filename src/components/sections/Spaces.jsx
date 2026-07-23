import { spaces } from '../../data/spaces'
import SectionTitle from '../ui/SectionTitle'
import SpaceCard from '../ui/SpaceCard'



function Spaces() {
  return (
    <section id="spaces" className="scroll-mt-20 py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          subtitle="La casa"
          title="Todo lo que vas a encontrar"
          description="Cada espacio está pensado para que no te falte nada durante tu estadía."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {spaces.map((space) => (
            <SpaceCard
              key={space.id}
              name={space.name}
              image={space.image}
              items={space.items}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Spaces