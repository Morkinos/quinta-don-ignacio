import SectionTitle from '../ui/SectionTitle'

function TestimonialCard({ name, comment, rating }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <SectionTitle subtitle={name} />
        <SectionTitle description={comment} />
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`text-lg ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            >
              ★
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TestimonialCard
        