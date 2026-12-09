import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { servicesSectionContent } from "@/content/services";
import type { Service } from "@/types/content";
import { ServiceIcon } from "@/features/services/components/ServiceIcon";
import styles from "@/features/services/components/ServicesSection.module.css";

interface ServiceCardProps {
  service: Readonly<Service>;
  delay?: number;
}

export function ServiceCard({ service, delay }: ServiceCardProps) {
  return (
    <Reveal
      as="li"
      className={styles.card}
      delay={delay}
      data-interactive-surface
    >
      <div className={styles.cardHeader} aria-hidden="true">
        <span className={styles.icon}>
          <ServiceIcon name={service.icon} />
        </span>
        <span className={styles.number}>{service.number}</span>
      </div>
      <h3 className={styles.cardTitle}>{service.title}</h3>
      <p className={styles.description}>{service.description}</p>
      <dl className={styles.details}>
        <div>
          <dt>{servicesSectionContent.problemLabel}</dt>
          <dd>{service.problem}</dd>
        </div>
        <div className={styles.value}>
          <dt>{servicesSectionContent.valueLabel}</dt>
          <dd>{service.potentialValue}</dd>
        </div>
      </dl>
      <div className={styles.actionRow}>
        <Link
          href={`${servicesSectionContent.contactHref}?service=${encodeURIComponent(service.id)}`}
          className={styles.action}
          aria-label={`${servicesSectionContent.actionLabel}: ${service.title}`}
        >
          {servicesSectionContent.actionLabel}
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  );
}
