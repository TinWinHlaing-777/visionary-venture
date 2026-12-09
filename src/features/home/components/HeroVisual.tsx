import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { homeContent } from "@/content/home";
import styles from "@/features/home/components/HeroSection.module.css";
import { Reveal } from "@/components/animations/Reveal";

export function HeroVisual() {
  return (
    <Reveal className={styles.visual} delay={0.15}>
      <div
        className={styles.orbit}
        aria-hidden="true"
        data-testid="hero-orbit"
      />
      <div className={styles.imageFrame}>
        <Image
          src={homeContent.image.src}
          alt={homeContent.image.alt}
          fill
          sizes="(min-width: 1024px) 38vw, (min-width: 640px) 70vw, 100vw"
          preload
          className={styles.image}
        />
      </div>
      <Link href={homeContent.focus.href} className={styles.focus}>
        <div>
          <h2 className={styles.focusLabel}>{homeContent.focus.label}</h2>
          <p className={styles.focusDescription}>
            {homeContent.focus.description}
          </p>
        </div>
        <ArrowUpRight aria-hidden="true" className={styles.focusArrow} />
      </Link>
    </Reveal>
  );
}
