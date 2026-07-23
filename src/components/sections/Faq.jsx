import { useState } from 'react'
import { faqs } from '../../data/faqs'
import SectionTitle from '../ui/SectionTitle'
import FaqItem from '../ui/FaqItem'

function Faq() {
  const [openId, setOpenId] = useState(null)

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="faq" className="scroll-mt-20 py-20 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        <SectionTitle
          subtitle="Dudas frecuentes"
          title="Preguntas Frecuentes"
        />

        <div>
          {faqs.map((faq) => (
            <FaqItem
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
              isOpen={openId === faq.id}
              onToggle={() => handleToggle(faq.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq