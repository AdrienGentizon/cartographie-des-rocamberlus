import Link from "@/components/Link/Link";

const paragraphStyle = {
  fontWeight: 200,
  fontSize: "0.875rem",
  lineHeight: "1.25rem",
};

const headingStyle = {
  fontWeight: 300,
  fontSize: "1.125rem",
  marginTop: "1.5rem",
};

export default function LegalPage() {
  return (
    <div className="px-4 py-2 text-left lg:px-16 lg:py-8">
      <h1 className="text-lg font-thin">
        Mentions légales et politique de confidentialité
      </h1>
      <p style={paragraphStyle}>Dernière mise à jour : 1er décembre 2026</p>

      <h2 style={headingStyle}>En bref</h2>
      <ul
        style={{ ...paragraphStyle, listStyle: "disc", paddingLeft: "1.5rem" }}
      >
        <li>Pas de publicité, pas de cookie de suivi.</li>
        <li>
          Mesure d&apos;audience anonyme : les visites sont comptées sans cookie
          et sans conservation de votre adresse IP.
        </li>
        <li>
          Le seul autre traitement est le formulaire de contact (nom, email,
          message), utilisé uniquement pour vous répondre.
        </li>
        <li>
          Les articles que vous avez déjà lus sont mémorisés sur votre appareil
          (stockage local), jamais transmis.
        </li>
        <li>
          Une question, une demande de suppression ? Écrivez via le{" "}
          <Link href="/contact" className="underline hover:text-purple-500">
            formulaire de contact
          </Link>
          .
        </li>
      </ul>

      <h2 style={headingStyle}>1. Qui sommes-nous</h2>
      <p style={paragraphStyle}>
        Le site est édité par Sonia Terhzaz et développé par Adrien Gentizon, à
        titre non professionnel.
      </p>
      <p style={paragraphStyle}>
        Directeur de la publication : Sonia Terhzaz
        <br />
        Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723,
        États-Unis
        <br />
        Contact :{" "}
        <Link href="/contact" className="underline hover:text-purple-500">
          formulaire de contact
        </Link>
      </p>

      <h2 style={headingStyle}>2. Vos données personnelles</h2>
      <p style={paragraphStyle}>
        Le responsable du traitement est Adrien Gentizon.
      </p>
      <p style={paragraphStyle}>
        <strong>Mesure d&apos;audience</strong> : nous mesurons la fréquentation
        du site de façon anonyme, sans cookie et sans conserver votre adresse
        IP, pour savoir quelles pages sont consultées (intérêt légitime). Ces
        statistiques sont conservées 30 jours.
      </p>
      <p style={paragraphStyle}>
        <strong>Formulaire de contact</strong> : si vous nous écrivez, votre
        nom, votre email et votre message sont utilisés uniquement pour vous
        répondre (exécution de votre demande).
      </p>
      <p style={paragraphStyle}>
        <strong>Articles déjà lus</strong> : votre navigateur mémorise
        localement les articles que vous avez consultés, afin de les signaler
        comme lus. Cette information reste sur votre appareil et ne nous est
        jamais transmise.
      </p>
      <p style={paragraphStyle}>
        <strong>Qui y a accès</strong> : nous-mêmes, ainsi que nos prestataires
        techniques (hébergement, envoi des messages de contact), qui agissent
        pour notre compte. Certains sont situés aux États-Unis ; ces transferts
        sont encadrés par le Data Privacy Framework UE–États-Unis ou par des
        clauses contractuelles types de la Commission européenne.
      </p>
      <p style={paragraphStyle}>
        <strong>Vos droits</strong> : l&apos;unique collecte de données a lieu
        lors de l&apos;envoi d&apos;un formulaire de contact, afin que nous
        puissions vous répondre. Nous pouvons à tout moment effacer cette donnée
        sur simple demande via ce même{" "}
        <Link href="/contact" className="underline hover:text-purple-500">
          formulaire de contact
        </Link>
        .
      </p>

      <h2 style={headingStyle}>3. Propriété et liens</h2>
      <p style={paragraphStyle}>
        Les contenus éditoriaux, images et textes du site sont protégés et ne
        peuvent pas être réutilisés sans autorisation. Nous ne sommes pas
        responsables du contenu des liens externes référencés sur le site.
      </p>
      <p style={paragraphStyle}>
        Ces mentions sont régies par le droit français. En cas de litige, nous
        privilégions une solution à l&apos;amiable ; à défaut, les tribunaux
        français sont compétents.
      </p>
    </div>
  );
}
