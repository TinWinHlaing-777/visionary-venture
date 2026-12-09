import Link from "next/link";
import type { NavigationItem } from "@/types/navigation";
import styles from "@/components/layout/Footer.module.css";

interface FooterNavigationProps {
  title: string;
  links: readonly NavigationItem[];
}

export function FooterNavigation({ title, links }: FooterNavigationProps) {
  return (
    <nav aria-label={`Footer ${title.toLowerCase()}`}>
      <h2 className={styles.heading}>{title}</h2>
      <ul className={styles.links}>
        {links.map((link) => (
          <li key={link.href}>
            <Link className={styles.link} href={link.href}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
