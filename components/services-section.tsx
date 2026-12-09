import { serviceCategories, type Service, type ServiceCategory } from '@/lib/data/services'
import { ServiceIllustration } from '@/components/service-illustration'
import styles from './services-section.module.css'

// Keep the entry boundary independent of the grid so future detail links or
// Sheet triggers can be introduced here without changing the category layout.
export function ServiceEntry({ service }: { service: Service }) {
  return <li className={styles.entry} data-service-id={service.id}>{service.name}</li>
}

export function ServiceCategoryPanel({ category }: { category: ServiceCategory }) {
  return (
    <article className={`${styles.panel} ${styles[category.id]}`} aria-labelledby={`services-${category.id}`}>
      <header className={styles.panelHeader}>
        <p className={styles.categoryLabel}>{category.label}</p>
        <h3 id={`services-${category.id}`}>{category.title}</h3>
      </header>
      <ServiceIllustration kind={category.illustration} className={styles.illustration} />
      <ul className={styles.list}>{category.services.map(service => <ServiceEntry key={service.id} service={service} />)}</ul>
    </article>
  )
}

export function ServicesSection() {
  return (
    <section id="services" className={`section ${styles.section}`} aria-labelledby="services-heading">
      <div className={styles.heading}>
        <p className="section-label"><span aria-hidden="true" />OUR SERVICES</p>
        <h2 id="services-heading">Build. Protect. Preserve.</h2>
      </div>
      <div className={styles.grid}>{serviceCategories.map(category => <ServiceCategoryPanel key={category.id} category={category} />)}</div>
    </section>
  )
}
