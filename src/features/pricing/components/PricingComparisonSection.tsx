import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { pricingPageContent } from "@/content/pricing";
import styles from "@/features/pricing/components/PricingPage.module.css";

export function PricingComparisonSection() {
  const content = pricingPageContent.comparison;
  return (
    <section
      aria-labelledby="pricing-comparison-heading"
      className={styles.section}
    >
      <EditorialHeading
        id="pricing-comparison-heading"
        eyebrow={content.eyebrow}
        title={content.title}
      />
      <Reveal>
        <div
          className={styles.tableViewport}
          role="region"
          aria-label="Scrollable package comparison"
          tabIndex={0}
        >
          <table className={styles.comparison}>
            <caption className="sr-only">{content.caption}</caption>
            <thead>
              <tr>
                {content.headers.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {content.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, index) => (
                    <td key={index}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={`${styles.note} ${styles.scrollHint}`}>
          {content.scrollHint}
        </p>
      </Reveal>
    </section>
  );
}
