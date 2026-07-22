function SectionTitle({ subtitle, title, description }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      {subtitle && (
        <span className="text-olive-700 uppercase tracking-wider text-sm font-semibold">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
        {title}
      </h2>
      {description && (
        <p className="text-gray-600 mt-4">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionTitle