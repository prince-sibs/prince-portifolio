import { createElement } from 'react'
import { Code2, Smartphone, Palette, MessageCircle, Image, Search, BrainCircuit, Gamepad2 } from 'lucide-react'

const services = [
  {
    title: 'Web Development',
    detail: 'Custom web solutions built with modern technologies and frameworks such as Next.js and React.',
    tags: ['Next.js', 'React'],
    Icon: Code2,
  },
  {
    title: 'Mobile App Development',
    detail: 'Custom mobile applications for iOS and Android devices.',
    tags: ['iOS', 'Android'],
    Icon: Smartphone,
  },
  {
    title: 'UI/UX Design',
    detail: 'User-friendly, visually appealing experiences for web and mobile applications.',
    tags: ['Web UI', 'Mobile UI'],
    Icon: Palette,
  },
  {
    title: 'WhatsApp Bot Development',
    detail: 'Bots for customer support, order tracking, and other practical customer workflows.',
    tags: ['Customer support', 'Order tracking'],
    Icon: MessageCircle,
  },
  {
    title: 'Graphic Design',
    detail: 'Professional visual materials for businesses, including logos, posters, and custom graphics.',
    tags: ['Logos', 'Posters', 'Brand graphics'],
    Icon: Image,
  },
  {
    title: 'SEO Optimization',
    detail: 'Search optimization focused on improving your website’s visibility online.',
    tags: ['Search visibility', 'On-page SEO'],
    Icon: Search,
  },
  {
    title: 'Machine Learning',
    detail: 'Experimental projects exploring intelligent systems and data-driven applications.',
    tags: ['Experimental', 'Data models', 'AI systems'],
    Icon: BrainCircuit,
  },
  {
    title: 'Game Development',
    detail: 'Experimental games and interactive experiences built with a focus on gameplay and player engagement.',
    tags: ['Experimental', 'Gameplay', 'Interactive experiences'],
    Icon: Gamepad2,
  },
]

export default function Services() {
  return (
    <section className="content-section services-section" id="services" aria-labelledby="services-title">
      <h2 className="content-section__title" id="services-title">Services</h2>
      <div className="service-list">
        {services.map((service) => (
          <article className="service-entry" key={service.title}>
            <div className="service-entry__heading">
              {createElement(service.Icon, { size: 18, strokeWidth: 1.7, 'aria-hidden': true })}
              <h3>{service.title}</h3>
            </div>
            <div className="service-entry__body">
              <p>{service.detail}</p>
              <ul className="skill-tags" aria-label={`${service.title} specialties`}>
                {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <p className="services-contact">Interested in discussing a project? <a className="inline-link" href="mailto:contact@princetha.dev">Get in touch</a> for a personalized quote.</p>
    </section>
  )
}
