import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Suivi devis — Démonstrateur", template: "%s — Suivi devis" },
  description: "Présentation officielle du démonstrateur Suivi devis, de son utilisation des services Google et de ses règles de confidentialité.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link className="brand" href="/" aria-label="Suivi devis — Accueil">
              <span className="brand-mark" aria-hidden="true">SD</span>
              <span><strong>Suivi devis</strong><small>Démonstrateur</small></span>
            </Link>
            <nav aria-label="Navigation principale">
              <Link href="/">Présentation</Link>
              <Link href="/confidentialite">Confidentialité</Link>
              <Link href="/conditions-utilisation">Conditions</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell footer-grid">
            <div><p className="footer-title">Suivi devis</p><p>Démonstrateur conçu et placé sous la responsabilité de Vincent Richard.</p></div>
            <nav aria-label="Informations légales">
              <Link href="/confidentialite">Politique de confidentialité</Link>
              <Link href="/conditions-utilisation">Conditions d’utilisation</Link>
              <a href="mailto:contactsuividevis@gentleimmo.com">Contact</a>
            </nav>
          </div>
          <div className="shell footer-bottom"><span>Dernière mise à jour : 28 août 2026</span><span>Cas d’étude — entreprise fictive</span></div>
        </footer>
      </body>
    </html>
  );
}
