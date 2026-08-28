import Link from "next/link";

export default function Home() {
  return (
    <main id="contenu">
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">Démonstrateur de certification professionnelle</p>
          <h1>Du devis préparé au suivi des relances.</h1>
          <p className="lead">
            Suivi devis est une application de démonstration conçue pour préparer,
            envoyer et suivre des devis depuis une interface unique.
          </p>
          <div className="actions">
            <a className="button primary" href="https://offer-follow-up.lovable.app/" target="_blank" rel="noreferrer">
              Accéder au démonstrateur <span aria-hidden="true">↗</span>
            </a>
            <Link className="button secondary" href="/confidentialite">
              Consulter la confidentialité
            </Link>
          </div>
          <p className="access-note">
            L’accès au démonstrateur peut être réservé aux comptes autorisés pour les besoins de l’évaluation.
          </p>
        </div>
        <aside className="status-card" aria-label="Statut du démonstrateur">
          <span className="status-line"><span className="status-dot" aria-hidden="true" />Démonstrateur actif</span>
          <dl>
            <div><dt>Interface</dt><dd>Lovable</dd></div>
            <div><dt>Automatisation</dt><dd>n8n auto-hébergé</dd></div>
            <div><dt>Données</dt><dd>Supabase</dd></div>
          </dl>
        </aside>
      </section>

      <section className="section shell" aria-labelledby="fonctionnement">
        <div className="section-heading">
          <p className="section-number">01</p>
          <div>
            <h2 id="fonctionnement">Un parcours de devis traçable</h2>
            <p>Le dispositif relie une interface web, des automatisations et des services spécialisés sans présenter l’entreprise fictive comme un éditeur réel.</p>
          </div>
        </div>
        <div className="feature-grid">
          <article><span className="feature-index">A</span><h3>Préparer</h3><p>Les informations du devis alimentent un classeur Google Sheets désigné afin de produire un document cohérent.</p></article>
          <article><span className="feature-index">B</span><h3>Exporter</h3><p>Le classeur est lu depuis Google Drive et exporté en PDF pour permettre sa prévisualisation et son envoi.</p></article>
          <article><span className="feature-index">C</span><h3>Suivre</h3><p>L’application centralise les états du devis, les échéances et les relances utiles au suivi commercial.</p></article>
        </div>
      </section>

      <section className="section shell split" aria-labelledby="acces-google">
        <div className="section-heading compact">
          <p className="section-number">02</p>
          <div><h2 id="acces-google">Accès aux services Google</h2><p>L’autorisation est accordée par le titulaire du compte Google et peut être retirée à tout moment.</p></div>
        </div>
        <div className="permission-list">
          <article><p className="permission-kind">Google Sheets</p><h3>Classeur de devis</h3><p>Lecture et mise à jour du classeur nécessaire à la préparation du devis. La portée Google autorisée est techniquement plus large ; l’application limite son usage à cette fonction.</p></article>
          <article><p className="permission-kind">Google Drive</p><h3>Lecture et export</h3><p>Consultation et téléchargement en lecture seule pour exporter le classeur en PDF. Aucun accès à Google Agenda n’est demandé.</p></article>
        </div>
      </section>

      <section className="section shell demo-panel" aria-labelledby="cadre">
        <div><p className="eyebrow">Transparence</p><h2 id="cadre">Un cas d’étude, pas une entreprise réelle</h2></div>
        <div className="demo-copy">
          <p>Toutes les personnes physiques et morales citées dans l’application sont des identités fictives utilisées pour mettre en scène un cas d’usage. Elles ne constituent ni une personne cliente, ni une entreprise éditrice, ni une entité juridique réelle.</p>
          <p>Ce site d’information est hébergé séparément de l’application. Il décrit son fonctionnement, ses règles d’utilisation et le traitement des données de manière publique.</p>
        </div>
      </section>
    </main>
  );
}
