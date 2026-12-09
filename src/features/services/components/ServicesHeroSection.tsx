import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { PageHero } from "@/components/common/PageHero";
import { serviceEngagements, servicesPageContent } from "@/content/services";
import styles from "@/features/services/components/ServicesPage.module.css";

export function ServicesHeroSection() {
  return (
    <PageHero id="services-page-heading" {...servicesPageContent.hero}>
      <Reveal>
        <nav
          aria-label={servicesPageContent.navigationLabel}
          className={styles.serviceNavigation}
        >
          <ul role="list">
            {serviceEngagements.map((service) => (
              <li key={service.id}>
                <Link href={`#${service.id}`}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </Reveal>
    </PageHero>
  );
}
