import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité du démonstrateur Suivi devis et description de son utilisation des données Google.",
};

export default function Confidentialite() {
  return (
    <main id="contenu" className="legal-page">
      <header className="legal-hero shell">
        <p className="eyebrow">Information relative aux données</p>
        <h1>Politique de confidentialité</h1>
        <p className="lead">Cette politique explique quelles données sont utilisées par Suivi devis, pour quelles finalités et comment retirer l’accès accordé.</p>
        <p className="effective-date">Version en vigueur au 28 août 2026</p>
      </header>
      <div className="legal-layout shell">
        <aside className="legal-summary" aria-label="Résumé de la politique">
          <p className="summary-label">En bref</p>
          <ul><li>Responsable réel : Vincent Richard</li><li>Cas d’étude et entreprise fictifs</li><li>Aucune revente de données</li><li>Aucun accès à Google Agenda</li><li>Accès Google révocable à tout moment</li></ul>
        </aside>
        <article className="legal-content">
          <section><h2>1. Responsable et contexte</h2><p>Le responsable du traitement et de l’application est <strong>Vincent Richard</strong>. Il peut être contacté à l’adresse <a href="mailto:contactsuividevis@gentleimmo.com">contactsuividevis@gentleimmo.com</a>.</p><p>Suivi devis est un démonstrateur produit dans le cadre d’une certification professionnelle. Toutes les personnes physiques et morales citées dans l’application sont des identités fictives utilisées pour mettre en scène un cas d’usage. Elles ne constituent ni une personne cliente, ni une entreprise éditrice, ni une entité juridique réelle.</p></section>
          <section><h2>2. Données traitées</h2><p>Selon les fonctions utilisées, le dispositif peut traiter :</p><ul><li>les informations nécessaires à l’authentification de l’utilisateur ;</li><li>les coordonnées de démonstration des clients et les données des devis ;</li><li>les états, échéances et traces nécessaires au suivi des devis ;</li><li>les données figées d’un devis et le fichier PDF généré ;</li><li>les journaux techniques strictement nécessaires au fonctionnement et à la sécurité.</li></ul></section>
          <section>
            <h2>3. Accès aux données Google</h2><p>L’application demande deux autorisations Google :</p>
            <dl className="scope-list">
              <div><dt><code>.../auth/spreadsheets</code></dt><dd>Cette portée permet techniquement de consulter, modifier, créer et supprimer des feuilles de calcul. Suivi devis l’utilise uniquement pour lire et mettre à jour le classeur de devis désigné, afin de préparer le document demandé.</dd></div>
              <div><dt><code>.../auth/drive.readonly</code></dt><dd>Cette portée permet de consulter et télécharger les fichiers Google Drive. Suivi devis l’utilise en lecture seule pour accéder au classeur désigné et l’exporter au format PDF.</dd></div>
            </dl>
            <p>L’application ne demande aucun accès à Google Agenda, Gmail, aux contacts ou au contenu des messages. Les données obtenues par les API Google ne sont ni vendues, ni utilisées à des fins publicitaires, ni utilisées pour entraîner un modèle.</p>
            <p>L’utilisation et le transfert à toute autre application des informations reçues des API Google respectent la politique relative aux données utilisateur des services API Google, notamment ses exigences d’utilisation limitée.</p>
          </section>
          <section><h2>4. Finalités et fondements</h2><p>Les données sont utilisées pour :</p><ul><li>authentifier les utilisateurs autorisés et sécuriser l’accès ;</li><li>préparer, prévisualiser, envoyer et suivre les devis ;</li><li>générer le PDF correspondant au devis demandé ;</li><li>assurer la traçabilité, le diagnostic et la sécurité du dispositif.</li></ul><p>Dans le cadre du démonstrateur, ces traitements répondent à la demande de l’utilisateur autorisé et à l’intérêt légitime d’assurer le fonctionnement, la démonstration et la sécurité du service.</p></section>
          <section><h2>5. Hébergement et destinataires</h2><p>L’interface applicative est hébergée par Lovable. Les automatisations sont exécutées par une instance n8n auto-hébergée sur un serveur OVHcloud. Les données applicatives et les fichiers associés sont conservés dans l’instance Supabase du projet, configurée dans une région française. Google traite les données nécessaires au fonctionnement de Sheets, Drive et OAuth.</p><p>Ces prestataires interviennent uniquement pour fournir leurs services techniques. Certains sont susceptibles de traiter des données hors de l’Espace économique européen selon leurs conditions et mécanismes de protection applicables.</p></section>
          <section><h2>6. Conservation</h2><p>Les données figées du devis et le PDF associé sont conservés pendant une durée maximale de trois ans, puis supprimés ou anonymisés. Les journaux techniques sont conservés uniquement pendant la durée nécessaire au diagnostic et à la sécurité. Une suppression anticipée peut être demandée à l’adresse de contact.</p></section>
          <section><h2>7. Partage et usages exclus</h2><p>Les données ne sont ni vendues, ni louées, ni partagées à des fins commerciales ou publicitaires. Aucun profilage commercial n’est réalisé. L’accès humain aux données est limité aux opérations nécessaires à l’administration, au support ou à la sécurité.</p></section>
          <section><h2>8. Retirer l’accès Google et demander la suppression</h2><p>L’autorisation Google peut être retirée à tout moment depuis la page <a href="https://myaccount.google.com/permissions" target="_blank" rel="noreferrer">Applications et services tiers de votre compte Google</a>. Le retrait empêche les nouveaux accès, mais ne supprime pas automatiquement les données déjà produites.</p><p>Pour demander l’accès, la rectification ou la suppression de données, écrivez à <a href="mailto:contactsuividevis@gentleimmo.com">contactsuividevis@gentleimmo.com</a>. Une demande peut nécessiter une vérification raisonnable de l’identité du demandeur.</p></section>
          <section><h2>9. Sécurité et évolution de la politique</h2><p>Des mesures techniques et organisationnelles raisonnables protègent les accès, les secrets d’authentification et les données stockées. Aucun système ne peut toutefois garantir une sécurité absolue. Cette politique sera mise à jour si les fonctions, les données traitées ou les prestataires évoluent ; sa date de version figurera en tête.</p></section>
        </article>
      </div>
    </main>
  );
}
