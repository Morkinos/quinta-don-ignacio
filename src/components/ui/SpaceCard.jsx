function SpaceCard({ name, image, items }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <img
        src={image}
        alt={`Vista de ${name.toLowerCase()}`}
        className="w-full h-48 object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3">{name}</h3>

        <ul className="space-y-1">
          {items.map((item) => (
            <li key={item} className="text-gray-600 text-sm flex items-start gap-2">
              <span className="text-olive-700 mt-1">•</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default SpaceCard