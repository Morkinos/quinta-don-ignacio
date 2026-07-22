function PlaceCard({ name, image, distance, description }) {
  return (
    <div className="rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
      <div className="relative h-52 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute bottom-3 left-3 bg-white/90 text-olive-900 text-xs font-semibold px-3 py-1 rounded-full">
          {distance}
        </span>
      </div>

      <div className="p-5 bg-white">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{name}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  )
}

export default PlaceCard