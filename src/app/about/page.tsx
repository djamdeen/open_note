import Link from "next/link";
import { ExternalLink, FileText, Mail } from "lucide-react";
import { SITE } from "@/lib/site";
import styles from "./page.module.css";

export default function AboutPage() {
  return (
    <div className={styles.container}>
      <div className={styles.logo} aria-hidden="true">
        <FileText size={24} />
      </div>
      <h1 className={styles.title}>{SITE.name}</h1>
      <p className={styles.description}>{SITE.description}</p>
      <p className={styles.tagline}>Gratuit · Open source · Sans compte</p>

      <div className={styles.links}>
        <a href={`mailto:${SITE.email}`} className={styles.link}>
          <Mail size={16} aria-hidden="true" />
          {SITE.email}
        </a>
        <a
          href={SITE.github}
          className={styles.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={16} aria-hidden="true" />
          Contribuer sur GitHub
        </a>
      </div>

      <Link href="/" className={styles.backLink}>
        Retour à l&apos;application
      </Link>
    </div>
  );
}
