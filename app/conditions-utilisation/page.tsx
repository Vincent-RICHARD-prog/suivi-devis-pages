import type { Metadata } from "next";

export const metadata: Metadata = { title: "Conditions d’utilisation", description: "Conditions d’utilisation du démonstrateur Suivi devis." };

export default function ConditionsUtilisation() {
  return (
    <main id="contenu" className="legal-page">
      <header className="legal-hero shell">
        <p className="eyebrow">Cadre d’utilisation</p><h1>Conditions d’utilisation</h1>
        <p className="lead">Suivi devis est un démonstrateur pédagogique. Ces conditions définissent son périmètre, ses limites et les règles applicables à son utilisation.</p>
        <p className="effective-date">Version en vigueur au 28 août 2026</p>
      </header>
      <div className="legal-layout shell">
        <aside className="legal-summary" aria-label="Résumé des conditions"><p className="summary-label">Points essentiels</p><ul><li>Démonstrateur, sans engagement commercial</li><li>Accès réservé aux personnes autorisées</li><li>Données réelles déconseillées</li><li>Services tiers sans garantie de disponibilité</li><li>Droit français applicable</li></ul></aside>
        <article className="legal-content">
          <section><h2>1. Objet et éditeur</h2><p>Suivi devis est édité sous la responsabilité de <strong>Vincent Richard</strong>, joignable à <a href="mailto:contactsuividevis@gentleimmo.com">contactsuividevis@gentleimmo.com</a>. Il a été réalisé comme démonstrateur dans le cadre d’une certification professionnelle.</p><p>Toutes les personnes physiques et morales citées dans l’application sont des identités fictives utilisées pour mettre en scène un cas d’usage. Elles ne constituent ni une personne cliente, ni une entreprise éditrice, ni une entité juridique réelle.</p></section>
          <section><h2>2. Acceptation et accès</h2><p>L’utilisation du démonstrateur implique l’acceptation des présentes conditions. L’accès peut être limité à des comptes expressément autorisés, notamment aux membres du jury, aux évaluateurs et aux personnes participant aux essais.</p><p>Les identifiants d’accès sont personnels. L’utilisateur doit préserver leur confidentialité et signaler tout accès suspect à l’adresse de contact.</p></section>
          <section><h2>3. Fonctionnalités</h2><p>Le démonstrateur permet notamment de préparer des devis, d’en générer un aperçu PDF, d’en suivre l’état et d’organiser les relances associées. Certaines fonctions reposent sur Google Sheets, Google Drive, n8n, Supabase, Lovable, OVHcloud et des services d’envoi.</p><p>Les fonctionnalités sont fournies aux seules fins de démonstration et d’évaluation. Elles ne constituent pas un service de facturation, de comptabilité, d’archivage légal ou de signature électronique certifiée.</p></section>
          <section><h2>4. Règles d’utilisation</h2><p>L’utilisateur s’engage à :</p><ul><li>utiliser le service uniquement dans le cadre autorisé ;</li><li>ne pas tenter de contourner l’authentification ou les restrictions d’accès ;</li><li>ne pas introduire de contenu illicite, malveillant ou portant atteinte à un tiers ;</li><li>ne pas perturber le service ni soumettre un volume automatisé de requêtes ;</li><li>privilégier des données fictives et éviter toute donnée sensible ou confidentielle.</li></ul></section>
          <section><h2>5. Services Google</h2><p>L’accès à Google Sheets et Google Drive suppose le consentement du titulaire du compte Google connecté. Ce consentement peut être retiré à tout moment depuis les paramètres du compte Google. Le retrait peut rendre indisponibles les fonctions de préparation et d’export PDF.</p><p>L’utilisateur reste soumis aux conditions applicables aux services Google qu’il utilise. Suivi devis ne demande aucun accès à Google Agenda.</p></section>
          <section><h2>6. Disponibilité et modifications</h2><p>Le démonstrateur peut être modifié, interrompu ou retiré sans préavis pour maintenance, correction, évolution ou fin de l’évaluation. Aucune disponibilité continue, absence d’erreur ou conservation permanente n’est garantie.</p></section>
          <section><h2>7. Propriété intellectuelle</h2><p>Les contenus, la structure et les éléments propres au démonstrateur restent protégés par les droits applicables. Les marques, logiciels et services tiers demeurent la propriété de leurs titulaires respectifs. L’accès au service n’emporte aucun transfert de droits de propriété intellectuelle.</p></section>
          <section><h2>8. Responsabilité</h2><p>Le démonstrateur ne doit pas être utilisé comme fondement unique d’une décision commerciale, comptable, fiscale ou juridique. Dans les limites permises par la loi, l’éditeur ne répond pas des dommages résultant d’un usage non conforme, d’une donnée erronée, d’une interruption ou de la défaillance d’un service tiers.</p></section>
          <section><h2>9. Données personnelles</h2><p>Le traitement des données et l’utilisation des autorisations Google sont décrits dans la <a href="/confidentialite">politique de confidentialité</a>, qui fait partie du cadre d’utilisation du service.</p></section>
          <section><h2>10. Droit applicable et contact</h2><p>Les présentes conditions sont régies par le droit français. Toute question ou difficulté doit d’abord être adressée à <a href="mailto:contactsuividevis@gentleimmo.com">contactsuividevis@gentleimmo.com</a> afin de rechercher une solution amiable.</p></section>
        </article>
      </div>
    </main>
  );
}
