/**
 * Contenu des pages locales et des pages métiers.
 *
 * Chaque page possède son propre texte : pas de gabarit recopié avec seul le
 * nom de la commune ou du métier remplacé. Les pages sont générées par les
 * routes dynamiques `creation-site-internet/[zone].astro` et
 * `site-internet-artisan/[metier].astro`.
 */

export interface Faq {
  question: string;
  answer: string;
}

export interface ContextSection {
  title: string;
  paragraphs: readonly string[];
}

export interface ZonePage {
  slug: string;
  kind: "city" | "department" | "region";
  name: string;
  linkLabel: string;
  title: string;
  description: string;
  h1: string;
  tagline: string;
  intro: readonly string[];
  context: readonly ContextSection[];
  points: readonly string[];
  faq: readonly Faq[];
  nearby?: readonly string[];
  nearbyLabel?: string;
}

export interface Demo {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  imageWidth: string;
  imageHeight: string;
}

export interface MetierPage {
  slug: string;
  name: string;
  plural: string;
  linkLabel: string;
  title: string;
  description: string;
  h1: string;
  tagline: string;
  intro: readonly string[];
  needs: readonly ContextSection[];
  context: readonly ContextSection[];
  faq: readonly Faq[];
  demo?: Demo;
}

export const zonePages = [
  {
    slug: "peret",
    kind: "city",
    name: "Péret",
    linkLabel: "Création de site internet à Péret",
    title: "Création de site internet à Péret (Hérault) | OcciCode",
    description:
      "Création de site internet à Péret pour artisans, vignerons et petites entreprises du cœur d'Hérault. Site rapide, référencement local et devis gratuit.",
    h1: "Création de site internet à Péret",
    tagline: "OcciCode est basé à Péret",
    intro: [
      "OcciCode est installé à Péret, dans le cœur de l'Hérault. Je connais le village, ses vignes et les petites entreprises qui y travaillent, et je conçois des sites internet pour les artisans et les TPE du secteur.",
      "Un site vitrine bien fait ne sert pas seulement à exister en ligne. Il montre votre travail, rassure un client qui vous cherche sur Google et lui donne envie de vous appeler.",
    ],
    context: [
      {
        title: "Un village, des activités variées",
        paragraphs: [
          "Péret est un village viticole entouré de collines, à quelques minutes de Clermont-l'Hérault et du lac du Salagou. Les artisans, vignerons et hébergements touristiques du secteur travaillent souvent avec une clientèle locale, mais aussi avec des visiteurs de passage.",
          "Quand quelqu'un cherche un artisan à Péret ou dans les villages voisins, il tape rarement votre nom. Il tape votre métier et votre commune. Un site clair, avec vos services et votre zone d'intervention, vous rend visible sur ces recherches.",
        ],
      },
      {
        title: "Un site pour les vignes et le tourisme vert",
        paragraphs: [
          "Le paysage de Péret est marqué par la vigne, mais le village profite aussi de la proximité du Salagou et des villages de caractère. Un domaine, un gîte ou un artisan peut montrer son cadre de travail et donner envie de venir sur place.",
          "Les photos de paysage suffisent rarement. Une photo de votre production, de votre atelier ou de votre accueil dit plus sur votre activité qu'une vue générale de collines. Le site peut raconter cette spécificité sans emprunter les images de tout le monde.",
        ],
      },
    ],
    points: [
      "Une page d'accueil qui dit en quelques secondes ce que vous faites et où vous intervenez.",
      "Vos réalisations ou vos produits en photos, avec des légendes utiles.",
      "Un téléphone cliquable et un formulaire qui fonctionne.",
      "Un référencement local sur Péret et les communes voisines.",
    ],
    faq: [
      {
        question: "Travaillez-vous sur place à Péret ?",
        answer:
          "Oui. OcciCode est basé à Péret. On peut se rencontrer au village ou dans les environs pour parler du projet, puis avancer à distance si vous préférez.",
      },
      {
        question: "Mon activité est saisonnière, un site est-il utile ?",
        answer:
          "Oui, à condition de prévoir les bonnes pages. Un hébergement touristique, un domaine viticole ou une activité de plein air peut afficher ses horaires, sa disponibilité et ses conditions d'accueil, et rester visible le reste de l'année.",
      },
      {
        question: "Puis-je garder un site simple ?",
        answer:
          "Oui. Une page d'accueil, une page de présentation et une page contact suffisent souvent pour démarrer. On ajoute des pages quand le contenu le justifie, pas pour remplir.",
      },
    ],
    nearby: [
      "Clermont-l'Hérault",
      "Villeneuvette",
      "Mourèze",
      "Lac du Salagou",
    ],
  },
  {
    slug: "beziers",
    kind: "city",
    name: "Béziers",
    linkLabel: "Création de site internet à Béziers",
    title: "Création de site internet à Béziers (Hérault) | OcciCode",
    description:
      "Création de site internet à Béziers pour artisans, commerçants et TPE : site vitrine, référencement local et photos de vos réalisations. Devis gratuit.",
    h1: "Création de site internet à Béziers",
    tagline: "Un site pour les artisans et commerçants du Biterrois",
    intro: [
      "Béziers est une ville d'artisans et de commerçants, entre le canal du Midi, le centre ancien et les vignes du Biterrois. Un site internet doit vous aider à être trouvé par les habitants, mais aussi par les visiteurs qui passent dans le secteur.",
      "Je conçois des sites simples et rapides, sans usine à gaz, pour les petites structures qui n'ont pas de service marketing. Vous savez ce que vous payez et ce que vous obtenez.",
    ],
    context: [
      {
        title: "Une clientèle locale et touristique",
        paragraphs: [
          "Autour des écluses de Fonseranes, de la cathédrale Saint-Nazaire et du centre ancien, les artisans biterrois accueillent une clientèle locale et touristique. La Feria, au mois d'août, attire aussi beaucoup de monde. Un site peut préparer ces périodes et rester utile toute l'année.",
          "Beaucoup de clients cherchent un artisan sur Google avant d'appeler. Si votre fiche Google est la seule présence en ligne, le visiteur ne voit ni vos réalisations, ni vos prestations, ni votre façon de travailler.",
        ],
      },
      {
        title: "Au-delà de la fiche Google",
        paragraphs: [
          "Une fiche Google bien remplie est indispensable, mais elle ne permet pas d'expliquer un savoir-faire, de montrer une galerie de chantiers ou de présenter plusieurs prestations en détail. Le site prend le relais.",
          "Il peut aussi préparer les périodes chargées. Les clients qui préparent la Feria ou un séjour sur le canal du Midi peuvent trouver vos horaires, vos conditions d'accueil et vos disponibilités avant de vous appeler.",
        ],
      },
    ],
    points: [
      "Un site qui présente vos prestations et vos réalisations biterroises.",
      "Des photos de chantiers ou de produits, avec des textes qui expliquent le travail.",
      "Une adresse, une zone d'intervention et un contact visibles.",
      "Une base de référencement local pour ressortir sur les recherches à Béziers.",
    ],
    faq: [
      {
        question: "Pouvez-vous venir à Béziers pour le projet ?",
        answer:
          "Oui, je me déplace à Béziers et dans le Biterrois pour le premier rendez-vous. Ensuite, on peut travailler à distance si cela vous fait gagner du temps.",
      },
      {
        question: "Faut-il refaire mon site existant ?",
        answer:
          "Pas forcément. On regarde ensemble ce qui fonctionne et ce qui vous coûte des demandes. Une refonte partielle suffit parfois, mais je vous le dis clairement avant de commencer.",
      },
      {
        question: "Le site peut-il mettre en avant la Feria ?",
        answer:
          "Oui, une page ou une mention temporaire peut annoncer vos horaires et vos offres pendant la Feria. Le reste du site continue de fonctionner le reste de l'année.",
      },
    ],
    nearby: ["Sérignan", "Valras-Plage", "Lignan-sur-Orb", "Canal du Midi"],
  },
  {
    slug: "pezenas",
    kind: "city",
    name: "Pézenas",
    linkLabel: "Création de site internet à Pézenas",
    title: "Création de site internet à Pézenas (Hérault) | OcciCode",
    description:
      "Création de site internet à Pézenas pour artisans d'art, commerçants et restaurants. Site vitrine, photos, référencement local et devis gratuit.",
    h1: "Création de site internet à Pézenas",
    tagline: "Un site à la hauteur du centre ancien",
    intro: [
      "Pézenas vit beaucoup du tourisme et de son centre ancien. Les artisans d'art, les commerces et les restaurants y accueillent des visiteurs qui préparent leur venue sur internet.",
      "Un site bien construit donne envie de pousser la porte. Il montre ce que vous faites, où vous êtes et quand vous êtes ouvert.",
    ],
    context: [
      {
        title: "L'image compte, la lisibilité aussi",
        paragraphs: [
          "Entre les hôtels particuliers, les boutiques d'artisans et les rues du centre historique, l'image compte. Mais un beau site ne suffit pas s'il est lent, difficile à lire sur téléphone ou introuvable sur Google.",
          "La clientèle de Pézenas est en partie locale et en partie de passage. Votre site doit répondre aux deux : rassurer celui qui vit à côté et donner envie à celui qui prépare un week-end.",
        ],
      },
      {
        title: "Préparer la visite avant d'arriver",
        paragraphs: [
          "Beaucoup de visiteurs découvrent Pézenas en préparant un week-end. Ils cherchent un restaurant, une boutique d'artisan ou une activité avant de partir. Un site avec des photos récentes et des informations exactes les aide à choisir.",
          "Pour les commerces du centre ancien, le site peut aussi indiquer les jours de fermeture, les accès et les parkings proches. Ce sont des détails simples, mais ils évitent au client de renoncer à venir.",
        ],
      },
    ],
    points: [
      "Une présentation de votre atelier ou de votre commerce.",
      "Des photos de vos créations ou de vos plats, prises sur place.",
      "Des horaires et une adresse faciles à retrouver.",
      "Un référencement sur Pézenas et les communes voisines.",
    ],
    faq: [
      {
        question: "Je suis artisan d'art, un site est-il vraiment utile ?",
        answer:
          "Oui, si vous voulez montrer vos pièces et expliquer votre travail. Un site complète vos ventes en boutique ou sur les marchés. Il donne envie de venir vous voir et rassure sur votre savoir-faire.",
      },
      {
        question: "Puis-je mettre à jour mes horaires moi-même ?",
        answer:
          "Oui, selon la formule choisie. Une interface simple permet de modifier les horaires, les photos et les textes sans toucher au code.",
      },
      {
        question: "Travaillez-vous avec les restaurants de Pézenas ?",
        answer:
          "Oui. Un restaurant a besoin d'un menu lisible, d'horaires à jour et d'un accès facile. On peut aussi prévoir une réservation en ligne si votre organisation le permet.",
      },
    ],
    nearby: ["Caux", "Alignan-du-Vent", "Tourbes", "Roujan"],
  },
  {
    slug: "clermont-l-herault",
    kind: "city",
    name: "Clermont-l'Hérault",
    linkLabel: "Création de site internet à Clermont-l'Hérault",
    title: "Création de site internet à Clermont-l'Hérault | OcciCode",
    description:
      "Création de site internet à Clermont-l'Hérault pour artisans et TPE du secteur du Salagou. Site vitrine, référencement local et devis gratuit.",
    h1: "Création de site internet à Clermont-l'Hérault",
    tagline: "Entre la vallée de l'Hérault et le Salagou",
    intro: [
      "Clermont-l'Hérault se situe entre la vallée de l'Hérault, le lac du Salagou et les reliefs du cirque de Mourèze. Les artisans et les petites entreprises du secteur travaillent avec les habitants, mais aussi avec les visiteurs et les résidents secondaires.",
      "Un site internet vous permet de présenter votre activité au-delà du bouche-à-oreille et de répondre aux questions que les clients se posent avant d'appeler.",
    ],
    context: [
      {
        title: "Le tourisme nature comme point d'appui",
        paragraphs: [
          "Le tourisme nature autour du Salagou amène une clientèle qui prépare ses sorties et ses séjours en ligne. Pour un hébergement, un artisan ou un service de proximité, être visible sur ces recherches fait la différence.",
          "Le centre de Clermont-l'Hérault concentre les commerces et les services, mais les clients viennent aussi des villages alentour. Votre site doit indiquer clairement votre zone d'intervention et vos horaires.",
        ],
      },
      {
        title: "Un secteur entre lac et vignes",
        paragraphs: [
          "Autour du Salagou, les activités de plein air, les hébergements et les producteurs travaillent avec une clientèle qui change au fil des saisons. Le site peut présenter les prestations du moment et garder une trace des informations utiles le reste de l'année.",
          "Pour un artisan, la proximité du lac ne suffit pas à attirer des clients. Le site doit expliquer clairement les travaux réalisés, les communes couvertes et la façon de demander un devis.",
        ],
      },
    ],
    points: [
      "Un site qui parle de votre activité et de votre secteur, pas d'un catalogue générique.",
      "Des photos de vos réalisations ou de votre lieu.",
      "Une zone d'intervention claire autour de Clermont-l'Hérault.",
      "Des pages rapides, lisibles sur téléphone, pour les clients en déplacement.",
    ],
    faq: [
      {
        question:
          "Pouvez-vous travailler avec des entreprises autour du Salagou ?",
        answer:
          "Oui. Je couvre Clermont-l'Hérault et les communes du secteur, jusqu'au lac du Salagou et à Mourèze. On peut se rencontrer sur place ou travailler à distance.",
      },
      {
        question: "Mon activité est touristique, faut-il un site multilingue ?",
        answer:
          "Pas forcément au départ. On peut commencer par un site en français clair, puis ajouter une version anglaise si votre clientèle le demande. Mieux vaut un site utile dans une langue qu'un site incomplet dans trois.",
      },
      {
        question: "Quel est le délai pour un site vitrine ?",
        answer:
          "Comptez en moyenne deux à quatre semaines entre le premier échange et la mise en ligne, selon votre disponibilité pour fournir les textes et les photos. Le délai est précisé dans le devis.",
      },
    ],
    nearby: ["Lac du Salagou", "Mourèze", "Villeneuvette", "Canet"],
  },
  {
    slug: "montpellier",
    kind: "city",
    name: "Montpellier",
    linkLabel: "Création de site internet à Montpellier",
    title: "Création de site internet à Montpellier | OcciCode",
    description:
      "Création de site internet à Montpellier pour indépendants, artisans et TPE. Site vitrine rapide, référencement local et accompagnement direct.",
    h1: "Création de site internet à Montpellier",
    tagline: "Un site clair dans une métropole dense",
    intro: [
      "Montpellier est une métropole dense, avec beaucoup d'indépendants, de petites agences et de commerces. Dans un marché aussi concurrentiel, un site clair et rapide vous aide à être pris au sérieux.",
      "Je travaille avec des structures de toutes tailles, mais je garde la même approche: un interlocuteur unique, un périmètre défini et un site que vous pouvez faire évoluer.",
    ],
    context: [
      {
        title: "Des quartiers, des clientèles",
        paragraphs: [
          "Du centre historique à Antigone et Port Marianne, les quartiers de Montpellier ont des clientèles différentes. Un site peut cibler un quartier, une activité ou un type de client, sans multiplier les pages inutiles.",
          "La proximité avec le littoral et les communes de l'Hérault compte aussi. Si vous intervenez à Montpellier et alentour, votre site doit le montrer clairement.",
        ],
      },
      {
        title: "Se distinguer sans se disperser",
        paragraphs: [
          "Dans une métropole, la tentation est de parler à tout le monde. Un site plus resserré, qui assume une activité et une clientèle, est souvent plus convaincant qu'un catalogue de services trop large.",
          "Quelques pages bien écrites, avec des exemples concrets et une prise de contact directe, suffisent à présenter une activité. Le reste peut être ajouté plus tard, quand le besoin est réel.",
        ],
      },
    ],
    points: [
      "Un site professionnel pour un indépendant ou une TPE montpelliéraine.",
      "Une structure simple, avec les pages utiles et rien de plus.",
      "Un référencement local sur Montpellier et les communes voisines.",
      "Un contact direct, sans intermédiaire.",
    ],
    faq: [
      {
        question: "Vous déplacez-vous à Montpellier ?",
        answer:
          "Oui, sur rendez-vous. Je suis basé à Péret, dans l'Hérault. On peut aussi faire le premier échange en visioconférence si c'est plus simple.",
      },
      {
        question: "Travaillez-vous avec des indépendants ?",
        answer:
          "Oui. Une grande partie de mon travail concerne des artisans, des indépendants et des petites structures qui veulent un site sans passer par une agence.",
      },
      {
        question: "Pouvez-vous m'aider à me démarquer ?",
        answer:
          "Je ne promets pas de vous placer premier sur Google. Je construis un site lisible, rapide et bien structuré, avec des contenus qui parlent à vos clients. C'est la base d'un référencement durable.",
      },
    ],
    nearby: ["Castelnau-le-Lez", "Lattes", "Saint-Jean-de-Védas", "Juvignac"],
  },
  {
    slug: "sete",
    kind: "city",
    name: "Sète",
    linkLabel: "Création de site internet à Sète",
    title: "Création de site internet à Sète (Hérault) | OcciCode",
    description:
      "Création de site internet à Sète pour restaurants, artisans et locations de vacances. Site vitrine, photos, référencement local et devis gratuit.",
    h1: "Création de site internet à Sète",
    tagline: "Un site pour une ville entre port et mer",
    intro: [
      "Sète est une ville portuaire, serrée entre le mont Saint-Clair, les canaux et la mer. Les restaurants, les artisans et les activités liées au tourisme y travaillent avec une clientèle locale et avec des visiteurs venus de toute la France.",
      "Un site clair permet de présenter votre activité, vos horaires et votre accès avant que le client ne prépare sa venue ou ne réserve son séjour.",
    ],
    context: [
      {
        title: "Une ville qui se prépare avant la visite",
        paragraphs: [
          "Entre les canaux, la pointe courte et les plages, Sète se découvre souvent en préparant un week-end. Les visiteurs cherchent un restaurant, une sortie en bateau ou un logement avant d'arriver. Un site avec des photos récentes et des informations exactes les aide à choisir.",
          "Pour un restaurant, un commerce ou un hébergement, la fiche Google ne suffit pas à montrer l'ambiance, la carte ou les conditions d'accueil. Le site complète cette première impression et répond aux questions qui reviennent le plus souvent.",
        ],
      },
      {
        title: "Le port, la pêche et les métiers de la mer",
        paragraphs: [
          "La pêche, les chantiers et les activités portuaires font partie du quotidien sétois. Un artisan ou un professionnel de la mer peut expliquer son savoir-faire, montrer son matériel et préciser les prestations qu'il propose, sans passer par un discours général.",
          "La clientèle de Sète est à la fois locale et saisonnière. Un site doit pouvoir répondre aux deux : rassurer l'habitant qui cherche un service de proximité et donner envie au visiteur de passer commande ou de réserver.",
        ],
      },
    ],
    points: [
      "Une page d'accueil qui montre votre activité et votre emplacement à Sète.",
      "Des photos de votre lieu, de vos plats ou de votre atelier, prises sur place.",
      "Des horaires, un accès et un contact faciles à trouver sur téléphone.",
      "Un référencement local sur Sète et les communes voisines.",
    ],
    faq: [
      {
        question:
          "Mon restaurant est déjà bien noté sur Google, pourquoi un site ?",
        answer:
          "Une fiche Google donne l'adresse et les avis, mais pas votre carte complète, vos photos ni vos conditions de réservation. Le site vous permet de présenter ce que vous faites et de renvoyer vers votre système de réservation ou votre téléphone.",
      },
      {
        question: "Pouvez-vous travailler avec des locations saisonnières ?",
        answer:
          "Oui. Un site peut présenter le logement, les équipements, les règles d'accueil et un calendrier de disponibilité. Il complète les plateformes de réservation, sans en dépendre entièrement.",
      },
      {
        question: "Le site peut-il être mis à jour pendant la saison ?",
        answer:
          "Oui, selon la formule choisie. Les horaires, la carte ou les disponibilités peuvent être modifiés rapidement quand l'activité change.",
      },
    ],
    nearby: ["Frontignan", "Balaruc-les-Bains", "Bouzigues", "Montpellier"],
  },
  {
    slug: "agde",
    kind: "city",
    name: "Agde",
    linkLabel: "Création de site internet à Agde",
    title: "Création de site internet à Agde (Hérault) | OcciCode",
    description:
      "Création de site internet à Agde et au Cap d'Agde pour artisans, commerces et activités touristiques. Site vitrine, photos et référencement local.",
    h1: "Création de site internet à Agde",
    tagline: "Entre la ville ancienne et le littoral",
    intro: [
      "Agde réunit une ville ancienne, construite en basalte autour de la cathédrale, et un littoral très fréquenté au Cap d'Agde. Les activités y sont diverses : commerces, restauration, hébergement, sports nautiques et services de proximité.",
      "Un site internet doit aider le client à trouver la bonne adresse, à comprendre vos horaires et à vous contacter, que ce soit en pleine saison ou le reste de l'année.",
    ],
    context: [
      {
        title: "Deux clientèles, deux rythmes",
        paragraphs: [
          "Le Cap d'Agde accueille une clientèle touristique concentrée sur l'été, tandis que le centre ancien et les communes voisines vivent davantage au rythme des habitants. Votre site peut parler aux deux sans mélanger les informations.",
          "Quand une activité dépend fortement de la saison, la préparation se fait en ligne. Les visiteurs réservent, comparent et cherchent des réponses avant d'arriver. Une page claire évite les appels répétés pour les mêmes questions.",
        ],
      },
      {
        title: "Le canal et le patrimoine local",
        paragraphs: [
          "Le canal du Midi et le fleuve Hérault structurent une partie des déplacements et des loisirs. Un prestataire peut préciser son point de départ, ses conditions d'accès et la durée de ses sorties, plutôt que de laisser le client deviner.",
          "Le centre ancien d'Agde a son propre caractère, avec ses ruelles et sa pierre sombre. Les artisans et les commerces qui y travaillent peuvent montrer ce cadre et expliquer comment venir, où se garer et quand passer.",
        ],
      },
    ],
    points: [
      "Une présentation distincte de votre activité au Cap d'Agde ou dans le centre ancien.",
      "Des informations de saison, des horaires et des conditions d'accès à jour.",
      "Des photos de vos prestations, de votre commerce ou de votre matériel.",
      "Un référencement local sur Agde et les communes du secteur.",
    ],
    faq: [
      {
        question: "Je travaille uniquement l'été, un site est-il rentable ?",
        answer:
          "Un site peut rester utile toute l'année, même si votre activité est saisonnière. Il prépare la saison, répond aux questions et garde une trace de votre activité quand vous êtes fermé.",
      },
      {
        question: "Pouvez-vous distinguer Agde et le Cap d'Agde ?",
        answer:
          "Oui. On peut créer deux pages ou deux sections claires si les clientèles et les adresses sont différentes. L'objectif est que le visiteur trouve tout de suite le bon lieu.",
      },
      {
        question: "Faut-il une version en plusieurs langues ?",
        answer:
          "Pas obligatoirement au départ. Si une part importante de votre clientèle est étrangère, une version anglaise peut être ajoutée. Mieux vaut commencer par un site français complet et à jour.",
      },
    ],
    nearby: ["Vias", "Portiragnes", "Pézenas", "Canal du Midi"],
  },
  {
    slug: "lodeve",
    kind: "city",
    name: "Lodève",
    linkLabel: "Création de site internet à Lodève",
    title: "Création de site internet à Lodève (Hérault) | OcciCode",
    description:
      "Création de site internet à Lodève pour artisans d'art, producteurs et TPE de l'arrière-pays. Site vitrine, photos et référencement local.",
    h1: "Création de site internet à Lodève",
    tagline: "Un site pour les métiers de l'arrière-pays",
    intro: [
      "Lodève est une petite ville de l'arrière-pays héraultais, connue pour sa cathédrale, ses métiers d'art et sa position entre la vallée de la Lergue et les causses. Les artisans, les producteurs et les petites entreprises y travaillent souvent avec une clientèle de proximité.",
      "Un site internet donne une adresse stable à votre activité et permet de montrer vos réalisations à des clients qui ne passent pas devant votre atelier.",
    ],
    context: [
      {
        title: "Un savoir-faire à montrer",
        paragraphs: [
          "Lodève a une tradition de métiers d'art et de travail de la matière. Un artisan peut montrer ses pièces, expliquer ses techniques et indiquer comment commander ou visiter l'atelier. Ces informations manquent souvent sur les réseaux sociaux, qui défilent et s'oublient.",
          "Pour un producteur ou un commerce, le site peut présenter les produits disponibles, les périodes de vente et les points de retrait. Le client sait ce qu'il peut trouver avant de se déplacer.",
        ],
      },
      {
        title: "Une ville qui compte aussi sur les visiteurs",
        paragraphs: [
          "La cathédrale Saint-Fulcran, le musée et les randonnées du secteur amènent des visiteurs qui préparent leur passage. Un hébergement, un restaurant ou un artisan peut se rendre visible sur ces recherches avec des informations simples et exactes.",
          "L'arrière-pays est moins dense que le littoral, mais la concurrence en ligne y est aussi plus faible. Un site bien structuré, avec votre commune et votre métier, peut suffire à vous faire trouver.",
        ],
      },
    ],
    points: [
      "Une présentation de votre atelier, de vos produits ou de vos services.",
      "Des photos de vos pièces et de votre travail, avec des explications.",
      "Une adresse, des horaires et un contact adaptés à une clientèle qui se déplace.",
      "Un référencement local sur Lodève et les villages alentour.",
    ],
    faq: [
      {
        question: "Je vends surtout sur les marchés, pourquoi un site ?",
        answer:
          "Un site permet d'indiquer où vous serez, ce que vous proposez et comment vous contacter entre deux marchés. Il donne aussi une image plus stable que des publications dispersées.",
      },
      {
        question:
          "Pouvez-vous montrer mes pièces sans les mettre en vente en ligne ?",
        answer:
          "Oui. Une galerie peut présenter vos créations sans boutique en ligne. Le visiteur peut ensuite vous appeler, passer à l'atelier ou demander un devis.",
      },
      {
        question: "Travaillez-vous avec des artisans d'art ?",
        answer:
          "Oui. Le site met en valeur les pièces et le processus, avec des photos de qualité et des textes qui expliquent votre démarche. On évite les promesses commerciales qui ne vous ressemblent pas.",
      },
    ],
    nearby: [
      "Clermont-l'Hérault",
      "Lac du Salagou",
      "Cirque de Navacelles",
      "Saint-Guilhem-le-Désert",
    ],
  },
  {
    slug: "gignac",
    kind: "city",
    name: "Gignac",
    linkLabel: "Création de site internet à Gignac",
    title: "Création de site internet à Gignac (Hérault) | OcciCode",
    description:
      "Création de site internet à Gignac pour artisans, vignerons et TPE de la vallée de l'Hérault. Site vitrine, photos et référencement local.",
    h1: "Création de site internet à Gignac",
    tagline: "Au cœur de la vallée de l'Hérault",
    intro: [
      "Gignac se trouve dans la vallée de l'Hérault, entre vignes, garrigue et villages de caractère. Les artisans, les vignerons et les petites entreprises du secteur travaillent avec les habitants, mais aussi avec les visiteurs qui passent par la vallée.",
      "Un site bien construit permet de présenter votre activité au-delà du bouche-à-oreille et de répondre aux questions que les clients se posent avant de vous appeler.",
    ],
    context: [
      {
        title: "Une vallée entre vignes et patrimoine",
        paragraphs: [
          "Autour de Gignac, les domaines viticoles, les producteurs et les artisans partagent un territoire marqué par la vigne et la garrigue. Un site peut montrer le cadre, les produits et le travail qui se cache derrière, sans reprendre les photos génériques que tout le monde utilise.",
          "Les villages voisins, comme Aniane ou Saint-Jean-de-Fos, attirent aussi des visiteurs. Si votre activité s'adresse à eux, votre site doit indiquer clairement votre zone d'intervention et vos horaires.",
        ],
      },
      {
        title: "Un accès facile, une information claire",
        paragraphs: [
          "Gignac est traversée par des axes très fréquentés et reste proche de Montpellier. Beaucoup de clients viennent de la vallée ou de la métropole. Un site mobile, avec l'adresse, les horaires et un moyen de contact direct, leur évite de chercher.",
          "Pour un artisan, la proximité de la vallée ne remplace pas la preuve du travail. Les photos de chantiers, les explications sur les matériaux et les communes couvertes aident à demander un devis plus précis.",
        ],
      },
    ],
    points: [
      "Un site qui présente votre activité et votre implantation dans la vallée.",
      "Des photos de vos produits, de vos chantiers ou de votre atelier.",
      "Une zone d'intervention claire entre Gignac, Aniane et les villages voisins.",
      "Un référencement local sur Gignac et les communes alentour.",
    ],
    faq: [
      {
        question: "Mon domaine viticole a-t-il besoin d'un site ?",
        answer:
          "Oui, si vous voulez présenter vos cuvées, vos visites et vos points de vente. Le site complète les salons et les ventes directes, et reste disponible quand le client cherche votre domaine.",
      },
      {
        question: "Pouvez-vous créer une page pour chaque village ?",
        answer:
          "C'est possible quand chaque page a un contenu réel. Une page utile parle de votre activité dans ce secteur, pas seulement du nom de la commune. On commence par les zones où vous avez vraiment des clients.",
      },
      {
        question: "Le site peut-il rester simple ?",
        answer:
          "Oui. Une page d'accueil, une page de présentation et une page contact suffisent souvent. On ajoute des pages quand le contenu le justifie.",
      },
    ],
    nearby: [
      "Aniane",
      "Saint-Jean-de-Fos",
      "Saint-Guilhem-le-Désert",
      "Clermont-l'Hérault",
    ],
  },
  {
    slug: "herault",
    kind: "department",
    name: "Hérault",
    linkLabel: "Création de site internet dans l'Hérault",
    title: "Création de site internet dans l'Hérault | OcciCode",
    description:
      "Création de site internet pour artisans et TPE dans l'Hérault : de Béziers à Montpellier, site vitrine, référencement local et accompagnement direct.",
    h1: "Création de site internet dans l'Hérault",
    tagline: "De la côte au Haut-Languedoc",
    intro: [
      "L'Hérault ne se résume pas à une seule clientèle. Entre le littoral de Sète et d'Agde, les villes de Béziers et Montpellier, et les villages du Haut-Languedoc, les besoins des artisans et des TPE changent beaucoup.",
      "Je couvre l'ensemble du département depuis Péret. Un site doit parler de votre zone réelle, de vos saisons et de vos clients, pas d'un territoire abstrait.",
    ],
    context: [
      {
        title: "Le littoral et l'arrière-pays ne se ressemblent pas",
        paragraphs: [
          "Sur la côte, les activités touristiques ont besoin d'être visibles avant la saison. Dans l'arrière-pays, les artisans travaillent davantage avec les habitants et les résidents secondaires. Un même modèle de site ne convient pas aux deux.",
          "Je construis des sites légers, avec des pages claires et des photos utiles. Le référencement local se travaille ensuite avec vos contenus, votre fiche Google et les liens depuis les pages de votre secteur.",
        ],
      },
      {
        title: "Un département, plusieurs saisons",
        paragraphs: [
          "Sur le littoral, la haute saison concentre les demandes. Dans l'arrière-pays, l'activité se répartit autrement. Un site peut afficher des informations différentes selon la période sans être refait chaque année.",
          "Les communes couvertes, les délais et les modalités de rendez-vous changent aussi selon votre activité. Mieux vaut les écrire clairement que laisser le client deviner.",
        ],
      },
    ],
    points: [
      "Des pages locales pour Péret, Béziers, Pézenas, Clermont-l'Hérault, Montpellier, Sète, Agde, Lodève et Gignac.",
      "Un site adapté aux activités saisonnières ou à l'année.",
      "Des pages locales quand elles ont un contenu réel.",
      "Un rendez-vous sur place possible dans l'Hérault.",
    ],
    faq: [
      {
        question: "Intervenez-vous à Sète, Agde ou Lodève ?",
        answer:
          "Oui. Je me déplace dans l'Hérault pour les rendez-vous, et je travaille à distance quand c'est plus pratique. Les pages locales sont ajoutées quand elles ont assez de contenu spécifique.",
      },
      {
        question: "Pourquoi ne pas créer une page pour chaque village ?",
        answer:
          "Une page où seul le nom de la commune change ne rend service à personne. Je préfère des pages avec des exemples, une zone précise et des questions propres au secteur. On peut en ajouter au fur et à mesure.",
      },
      {
        question: "Le référencement local fonctionne-t-il pour un artisan ?",
        answer:
          "Oui, à condition de travailler votre nom, votre métier, votre commune et vos réalisations. Une fiche Google complète et un site structuré vont ensemble.",
      },
    ],
    nearby: ["Sète", "Agde", "Lodève", "Gignac", "Béziers", "Montpellier"],
    nearbyLabel: "Autour du Hérault",
  },
  {
    slug: "occitanie",
    kind: "region",
    name: "Occitanie",
    linkLabel: "Création de site internet en Occitanie",
    title: "Création de site internet en Occitanie | OcciCode",
    description:
      "Création de site internet pour artisans et TPE en Occitanie. Un développeur indépendant basé dans l'Hérault, en présentiel ou à distance.",
    h1: "Création de site internet en Occitanie",
    tagline: "Un développeur indépendant basé dans l'Hérault",
    intro: [
      "L'Occitanie est une région vaste, du littoral méditerranéen aux Cévennes et aux Pyrénées. Je travaille avec des artisans et des TPE de toute la région, depuis mon atelier de Péret.",
      "Pour les clients proches, on peut se rencontrer. Pour les autres, le projet avance par visioconférence et par téléphone, avec les mêmes étapes et le même suivi.",
    ],
    context: [
      {
        title: "La distance ne change pas la méthode",
        paragraphs: [
          "Un site internet n'a pas besoin d'être à côté de son développeur pour être bien fait. Il a besoin d'un brief clair, de contenus solides et d'un interlocuteur qui répond.",
          "Je privilégie les sites statiques, rapides et faciles à maintenir. Ils conviennent bien aux artisans, aux indépendants et aux petites structures qui n'ont pas besoin d'une plateforme complexe.",
        ],
      },
      {
        title: "Travailler à distance, sans perdre le contact",
        paragraphs: [
          "Un projet à distance fonctionne s'il y a des points réguliers et des décisions écrites. Je prépare une proposition claire, puis on valide la structure, les textes et les visuels avant la mise en ligne.",
          "Vous n'avez pas besoin d'être à côté de Péret pour suivre le projet. En revanche, vous devez pouvoir joindre quelqu'un quand une question se pose. C'est le sens de l'accompagnement direct que je propose.",
        ],
      },
    ],
    points: [
      "Un accompagnement à distance pour les entreprises hors Hérault.",
      "Des échanges en visioconférence ou par téléphone.",
      "Un nom de domaine à votre nom et un hébergement clair.",
      "La possibilité de se voir sur place dans l'Hérault.",
    ],
    faq: [
      {
        question:
          "Travaillez-vous avec des clients à Toulouse ou ailleurs en Occitanie ?",
        answer:
          "Oui. Une partie des projets se fait entièrement à distance. On se cale sur des points réguliers et vous validez chaque étape depuis chez vous.",
      },
      {
        question: "Comment se passe un projet à distance ?",
        answer:
          "On commence par un échange pour cadrer votre activité et vos besoins. Je vous envoie ensuite une proposition, puis une maquette. Les allers-retours se font par mail, téléphone ou visioconférence.",
      },
      {
        question: "Pourquoi choisir un développeur indépendant ?",
        answer:
          "Vous parlez directement à la personne qui conçoit et développe le site. Il n'y a pas d'intermédiaire entre votre demande et la personne qui la réalise.",
      },
    ],
    nearby: ["Montpellier", "Béziers", "Cévennes", "Toulouse"],
    nearbyLabel: "Autour de l'Occitanie",
  },
] as const satisfies readonly ZonePage[];

export const metierPages = [
  {
    slug: "paysagiste",
    name: "paysagiste",
    plural: "paysagistes",
    linkLabel: "Site internet pour paysagiste",
    title: "Création de site internet pour paysagiste | OcciCode",
    description:
      "Site internet pour paysagiste : galerie de réalisations, création et entretien de jardins, demande de devis. Site rapide et référencement local.",
    h1: "Création de site internet pour paysagiste",
    tagline: "Montrez vos jardins avant de les vendre",
    intro: [
      "Un paysagiste vend une transformation. Avant de choisir, un client veut voir des jardins qui lui ressemblent, comprendre votre façon de travailler et savoir si vous intervenez dans sa commune.",
      "Un site avec de vraies photos, des explications simples et une demande de devis bien placée fait ce travail à votre place, pendant que vous êtes sur un chantier.",
    ],
    needs: [
      {
        title: "Une galerie de réalisations",
        paragraphs: [
          "Des photos avant et après, avec le type de terrain et le projet réalisé. Une galerie honnête vaut mieux qu'une banque d'images générique.",
        ],
      },
      {
        title: "Des pages par prestation",
        paragraphs: [
          "Création de jardin, entretien, aménagements spécifiques. Chaque page peut expliquer votre méthode et les éléments qui font varier le devis.",
        ],
      },
      {
        title: "Une zone d'intervention claire",
        paragraphs: [
          "Les communes où vous vous déplacez et vos périodes de disponibilité. Un client doit savoir tout de suite si vous travaillez chez lui.",
        ],
      },
      {
        title: "Une demande de devis utile",
        paragraphs: [
          "Le type de projet, la surface approximative et la commune. Vous recevez une demande plus précise et le client sait à quoi s'attendre.",
        ],
      },
    ],
    context: [
      {
        title: "Les photos comptent plus que les adjectifs",
        paragraphs: [
          "Un jardin se juge sur une photo. Je préfère une galerie honnête, avec des prises de vue de vos chantiers, à une banque d'images générique. Les légendes peuvent raconter le projet et le type de terrain.",
          "Le rythme des saisons compte aussi. Un paysagiste ne travaille pas de la même façon en hiver et au printemps. Le site peut mettre en avant les prestations du moment et préparer les demandes pour la saison suivante.",
        ],
      },
      {
        title: "Un métier de saison et de confiance",
        paragraphs: [
          "Les demandes de création arrivent souvent avant le printemps, tandis que l'entretien se répartit sur l'année. Le site peut expliquer ces rythmes et éviter les demandes urgentes que vous ne pouvez pas honorer.",
          "Un client confie son jardin pour plusieurs années. Les photos de chantiers, les explications sur l'entretien et la façon de travailler comptent autant que le prix. Le site doit montrer cette continuité.",
        ],
      },
      {
        title: "Ce que le client cherche avant d'appeler",
        paragraphs: [
          "Avant de contacter un paysagiste, un client compare souvent plusieurs sites. Il regarde la qualité des photos, le type de jardins réalisés et la distance. S'il ne trouve pas ces informations, il passe au suivant.",
          "Une page d'accueil avec une réalisation forte, une phrase claire sur votre spécialité et un bouton de devis visible fait gagner du temps aux deux côtés.",
        ],
      },
    ],
    faq: [
      {
        question: "J'ai déjà un compte Instagram, ai-je besoin d'un site ?",
        answer:
          "Instagram montre vos photos, mais il ne remplace pas un site. Un site vous appartient, présente vos services et reste lisible par Google. Les deux peuvent coexister.",
      },
      {
        question: "Comment choisir les photos ?",
        answer:
          "Je vous conseille de montrer des chantiers terminés, mais aussi une photo de départ quand c'est possible. Les clients comprennent mieux le travail réalisé.",
      },
      {
        question: "Puis-je demander un devis depuis le site ?",
        answer:
          "Oui. Le formulaire peut demander le type de projet, la commune et quelques détails. Vous recevez une demande plus précise, et le client sait à quoi s'attendre.",
      },
    ],
    demo: {
      title: "Les Jardins du Biterrois",
      description: "Site vitrine d'un paysagiste avec un design moderne.",
      href: "https://demo2.occicode.fr",
      image: "/assets/images/demo2.webp",
      imageAlt: "Aperçu du site de démonstration Les Jardins du Biterrois",
      imageWidth: "1255",
      imageHeight: "942",
    },
  },
  {
    slug: "menuisier",
    name: "menuisier",
    plural: "menuisiers",
    linkLabel: "Site internet pour menuisier",
    title: "Création de site internet pour menuisier | OcciCode",
    description:
      "Site internet pour menuisier : atelier, sur-mesure, réalisations en bois et demande de devis. Un site rapide, avec vos plus belles pièces.",
    h1: "Création de site internet pour menuisier",
    tagline: "Votre atelier mérite mieux qu'une page Facebook",
    intro: [
      "Le travail d'un menuisier se voit dans les détails : une porte ajustée, un escalier, un meuble sur mesure. Un site internet peut montrer ces détails et expliquer votre façon de travailler, du dessin à la pose.",
      "Il permet aussi de filtrer les demandes. Un client qui comprend votre spécialité et vos délais vous contacte avec un projet plus précis.",
    ],
    needs: [
      {
        title: "Une présentation de l'atelier",
        paragraphs: [
          "Votre savoir-faire, votre méthode et les types de projets que vous acceptez. Un client doit comprendre ce qui vous distingue d'un menuisier industriel.",
        ],
      },
      {
        title: "Une galerie classée par projet",
        paragraphs: [
          "Portes, escaliers, meubles, agencements. Des photos de réalisation avec quelques explications sur les contraintes et les choix techniques.",
        ],
      },
      {
        title: "Les essences et les finitions",
        paragraphs: [
          "Le bois, les finitions et les délais font partie de la décision. Une page claire évite les échanges répétitifs et les malentendus.",
        ],
      },
      {
        title: "Un parcours de devis clair",
        paragraphs: [
          "Les informations utiles dès le premier message : type de projet, dimensions, commune et délai souhaité.",
        ],
      },
    ],
    context: [
      {
        title: "Montrer le processus, pas seulement le résultat",
        paragraphs: [
          "Une photo de meuble fini ne dit pas comment vous travaillez. Quelques images de l'atelier, du dessin ou de la pose rassurent un client qui hésite entre plusieurs artisans.",
          "Le sur-mesure soulève des questions de délai, de budget et de choix de matériaux. Une page dédiée évite les échanges répétitifs et vous fait gagner du temps.",
        ],
      },
      {
        title: "Le sur-mesure se prépare en amont",
        paragraphs: [
          "Un projet de menuiserie demande souvent plusieurs échanges avant le devis. Plus le client comprend vos contraintes, plus la demande arrive avec les bonnes informations : dimensions, usage, délai et budget.",
          "Le site peut expliquer les étapes, du premier croquis à la pose. Il peut aussi préciser les projets que vous ne faites pas, pour éviter les demandes hors sujet.",
        ],
      },
      {
        title: "Un site qui filtre les demandes",
        paragraphs: [
          "Tous les projets ne vous intéressent pas, et tous les clients ne sont pas prêts à payer le prix d'un travail sur mesure. Le site peut expliquer votre niveau de finition et le type de projets que vous acceptez.",
          "Cette clarté évite les rendez-vous inutiles. Elle attire aussi les clients qui cherchent précisément votre façon de travailler, ce qui rend les échanges plus simples.",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je montrer des projets en cours ?",
        answer:
          "Oui, à condition de ne pas les présenter comme terminés. Une photo d'atelier ou une étape de fabrication peut montrer votre méthode sans tromper le client.",
      },
      {
        question: "Faut-il un blog ?",
        answer:
          "Pas au départ. Quelques pages de réalisations bien documentées suffisent souvent. Un blog devient utile si vous voulez expliquer régulièrement vos choix de bois ou vos chantiers.",
      },
      {
        question: "Comment présenter mes prix ?",
        answer:
          "Vous pouvez rester sur un devis personnalisé. Le site peut expliquer les facteurs qui font varier le prix : dimensions, essence, finition et pose. Cela évite les malentendus.",
      },
    ],
    demo: {
      title: "L'Atelier du Bois",
      description: "Site vitrine d'un menuisier.",
      href: "https://demo1.occicode.fr",
      image: "/assets/images/demo1.webp",
      imageAlt: "Aperçu du site de démonstration L'Atelier du Bois",
      imageWidth: "1900",
      imageHeight: "950",
    },
  },
  {
    slug: "restaurant",
    name: "restaurant",
    plural: "restaurateurs",
    linkLabel: "Site internet pour restaurant",
    title: "Création de site internet pour restaurant | OcciCode",
    description:
      "Site internet pour restaurant : menu, horaires, réservation, photos et accès. Un site rapide et bien référencé pour les restaurateurs et artisans food.",
    h1: "Création de site internet pour restaurant et food trucks",
    tagline: "Un menu à jour et une table facile à trouver",
    intro: [
      "Un client qui cherche un restaurant veut trois choses : savoir ce qu'il va manger, si c'est ouvert et comment réserver. Si ces informations manquent, il passe au suivant.",
      "Un site simple règle ces questions et vous libère du temps au service. Il donne aussi une image plus soignée qu'une page Facebook laissée à l'abandon.",
    ],
    needs: [
      {
        title: "Un menu lisible et à jour",
        paragraphs: [
          "Les plats et les prix sur une page texte, pas dans un PDF difficile à ouvrir sur téléphone. Une mise à jour rapide évite les erreurs de prix.",
        ],
      },
      {
        title: "Des horaires et une adresse claires",
        paragraphs: [
          "Les jours d'ouverture, les services et un lien vers la carte. Le client doit pouvoir organiser sa venue sans appeler.",
        ],
      },
      {
        title: "Des photos prises sur place",
        paragraphs: [
          "Les plats, la salle et l'ambiance. Des photos réelles donnent plus envie qu'une image de banque d'images.",
        ],
      },
      {
        title: "Un moyen de réserver",
        paragraphs: [
          "Téléphone, formulaire ou module de réservation, selon votre organisation. L'outil doit rester simple à gérer au quotidien.",
        ],
      },
    ],
    context: [
      {
        title: "Le menu est la page la plus consultée",
        paragraphs: [
          "Un menu en PDF est souvent illisible sur téléphone. Une page texte, mise à jour facilement, donne envie de venir et évite les erreurs de prix.",
          "La réservation doit rester simple. Selon votre fonctionnement, un numéro de téléphone, un formulaire ou un module de réservation suffit. Je ne vous impose pas un outil que vous ne pourrez pas gérer.",
        ],
      },
      {
        title: "La fiche Google et le site se complètent",
        paragraphs: [
          "La fiche Google montre l'adresse, les horaires et les avis. Le site apporte le menu détaillé, l'histoire du restaurant et les informations sur la réservation. Les deux doivent rester cohérents.",
          "Si vous changez un plat ou un horaire, pensez à mettre les deux à jour. Un client qui arrive devant une porte fermée à cause d'un horaire faux ne revient pas facilement.",
        ],
      },
      {
        title: "Au-delà du menu",
        paragraphs: [
          "Un restaurant ne se résume pas à une liste de plats. Le site peut raconter l'origine des produits, le fonctionnement de la cuisine ou l'histoire du lieu. Ces informations donnent une raison de choisir votre table plutôt qu'une autre.",
          "Il peut aussi préparer les groupes, les événements ou les privatisations, si vous les proposez. Une page dédiée évite les appels répétitifs et permet de qualifier la demande.",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je modifier le menu moi-même ?",
        answer:
          "Oui, selon la formule choisie. Une interface simple permet de changer les plats et les prix sans passer par moi. Si vous préférez, je peux aussi m'en charger dans le cadre de la maintenance.",
      },
      {
        question: "Faut-il un module de réservation ?",
        answer:
          "Cela dépend de votre organisation. Pour un petit restaurant, le téléphone peut suffire. Pour une structure qui reçoit beaucoup de demandes, un module dédié peut faire gagner du temps.",
      },
      {
        question: "Le site remplace-t-il ma fiche Google ?",
        answer:
          "Non, les deux se complètent. La fiche Google sert à trouver le restaurant et à voir les avis. Le site donne le menu, l'histoire et les informations détaillées.",
      },
    ],
    demo: {
      title: "Le Mazet",
      description: "Site vitrine d'un restaurant.",
      href: "https://demo3.occicode.fr",
      image: "/assets/images/demo3.webp",
      imageAlt: "Aperçu du site de démonstration Le Mazet",
      imageWidth: "1900",
      imageHeight: "950",
    },
  },
  {
    slug: "plombier",
    name: "plombier",
    plural: "plombiers",
    linkLabel: "Site internet pour plombier",
    title: "Création de site internet pour plombier | OcciCode",
    description:
      "Site internet pour plombier : dépannage, sanitaires, chauffe-eau et devis. Un site rapide, avec téléphone cliquable et référencement local.",
    h1: "Création de site internet pour plombier",
    tagline: "Un site pensé pour les demandes de dépannage",
    intro: [
      "Un plombier reçoit deux types de demandes : l'urgence, quand une fuite ou une panne ne peut pas attendre, et le projet prévu, quand un client rénove sa salle de bain ou change son chauffe-eau.",
      "Votre site doit répondre aux deux, sans faire attendre le visiteur. Le numéro de téléphone doit être visible, les prestations claires et la zone d'intervention facile à comprendre.",
    ],
    needs: [
      {
        title: "Un téléphone cliquable sur mobile",
        paragraphs: [
          "Accessible dès l'arrivée sur le site. Une urgence ne supporte pas un formulaire caché en bas de page.",
        ],
      },
      {
        title: "Une page par famille de prestations",
        paragraphs: [
          "Dépannage, sanitaires, chauffe-eau. Chaque page explique ce que vous faites et dans quels cas vous intervenez.",
        ],
      },
      {
        title: "Votre zone d'intervention",
        paragraphs: [
          "Les communes où vous vous déplacez, pour éviter les demandes hors secteur et rassurer les clients proches.",
        ],
      },
      {
        title: "Des réalisations et un devis",
        paragraphs: [
          "Quelques photos de chantiers et un formulaire pour les projets prévus. L'urgence et le devis ne se traitent pas de la même façon.",
        ],
      },
    ],
    context: [
      {
        title: "Urgence et devis ne se traitent pas de la même façon",
        paragraphs: [
          "Pour une fuite, le client veut appeler tout de suite. Pour une rénovation, il veut comprendre ce que vous faites, voir des réalisations et demander un devis. Le site doit séparer ces parcours.",
          "Un client qui vous appelle ne sait pas toujours distinguer un plombier d'un autre. Les photos, les explications simples et les avis réels font la différence. Je ne crée pas de faux témoignages : on met en avant ce qui existe.",
        ],
      },
      {
        title: "Les demandes hors urgence",
        paragraphs: [
          "Toutes les demandes ne sont pas des urgences. Une salle de bain à rénover, un chauffe-eau à remplacer ou des travaux de plomberie prévus se préparent avec un devis et des photos.",
          "Le site peut séparer clairement ces demandes de l'assistance immédiate. Vous évitez ainsi de mélanger les appels urgents et les projets qui demandent un rendez-vous.",
        ],
      },
      {
        title: "La zone d'intervention et les appels",
        paragraphs: [
          "Un plombier perd du temps avec les demandes situées hors de sa zone. Afficher clairement les communes couvertes et les limites de déplacement évite ces échanges.",
          "À l'inverse, un client proche doit comprendre que vous pouvez intervenir chez lui. Une liste de communes et une phrase sur les délais suffisent, sans promettre une disponibilité que vous ne pouvez pas tenir.",
        ],
      },
    ],
    faq: [
      {
        question: "Faut-il afficher mes tarifs ?",
        answer:
          "Ce n'est pas obligatoire. Une fourchette ou un tarif de déplacement peut rassurer, à condition d'être exact. Le site peut aussi expliquer comment le devis est établi.",
      },
      {
        question: "Puis-je recevoir des demandes de devis par le site ?",
        answer:
          "Oui. Un formulaire clair, avec le type de travaux et la commune, vous évite les échanges inutiles. Vous pouvez aussi afficher votre téléphone pour les urgences.",
      },
      {
        question: "Le site peut-il m'aider à être trouvé à côté de chez moi ?",
        answer:
          "Oui. Le référencement local repose sur votre métier, votre commune et vos pages de prestations. Une fiche Google à jour complète le travail fait sur le site.",
      },
    ],
  },
  {
    slug: "macon",
    name: "maçon",
    plural: "maçons",
    linkLabel: "Site internet pour maçon",
    title: "Création de site internet pour maçon | OcciCode",
    description:
      "Site internet pour maçon : chantiers, rénovation, murs et terrasses. Un site avec vos réalisations et une demande de devis claire.",
    h1: "Création de site internet pour maçon",
    tagline: "Des chantiers qui parlent d'eux-mêmes",
    intro: [
      "Un maçon est jugé sur ses chantiers. Un site internet peut montrer des murs, des terrasses, des rénovations et expliquer comment vous travaillez, sans attendre le bouche-à-oreille.",
      "Il permet aussi de rassurer sur votre zone d'intervention, vos délais et votre façon de préparer un devis.",
    ],
    needs: [
      {
        title: "Une galerie de chantiers",
        paragraphs: [
          "Des photos avant et après, avec le type de travaux. Une terrasse terminée se comprend mieux quand on voit le terrain de départ.",
        ],
      },
      {
        title: "Une page par type de travaux",
        paragraphs: [
          "Rénovation, terrasse, mur, extension. Chaque page peut expliquer votre méthode et les contraintes du chantier.",
        ],
      },
      {
        title: "Votre zone et vos disponibilités",
        paragraphs: [
          "Les communes couvertes et les délais moyens. Un client sait si vous pouvez venir chez lui et quand.",
        ],
      },
      {
        title: "Un formulaire de devis précis",
        paragraphs: [
          "La nature des travaux, la commune et quelques photos. Vous préparez un devis avec des informations utiles dès le départ.",
        ],
      },
    ],
    context: [
      {
        title: "Le chantier avant, le chantier après",
        paragraphs: [
          "Une photo de terrasse terminée est belle, mais elle ne montre pas le travail de préparation. Les photos avant et après donnent une idée plus juste de votre savoir-faire.",
          "Si vous disposez d'assurances ou de labels, le site peut les mentionner. Je n'invente rien : on affiche uniquement ce que vous pouvez justifier.",
        ],
      },
      {
        title: "La préparation fait la différence",
        paragraphs: [
          "Un chantier de maçonnerie se prépare avec des plans, des accès et des contraintes de terrain. Le site peut expliquer les informations que vous demandez avant de chiffrer, pour recevoir des demandes plus complètes.",
          "Les photos de chantiers terminés attirent l'œil, mais les détails sur les matériaux et la méthode rassurent. Un client qui comprend le travail accepte plus facilement un devis détaillé.",
        ],
      },
      {
        title: "Les photos et les garanties",
        paragraphs: [
          "Un client qui confie un mur porteur ou une terrasse veut être rassuré. Les photos de chantiers comparables et les explications sur les matériaux l'aident à se projeter.",
          "Les assurances et les labels ne doivent pas être affichés comme une décoration. On mentionne uniquement ceux que vous pouvez justifier, avec les informations exactes.",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je montrer tous mes chantiers ?",
        answer:
          "Vous pouvez montrer les chantiers que vos clients acceptent de voir en ligne. Une photo sans adresse précise suffit souvent, et évite de divulguer un lieu privé.",
      },
      {
        question: "Faut-il une page par type de travaux ?",
        answer:
          "C'est utile quand chaque activité a assez de contenu. Une page pour les terrasses et une page pour la rénovation peuvent aider Google et le client. On évite les pages vides.",
      },
      {
        question: "Comment se passe le devis ?",
        answer:
          "Le formulaire peut demander la commune, le type de travaux et quelques photos. Vous préparez ensuite votre devis avec des informations plus précises.",
      },
    ],
  },
] as const satisfies readonly MetierPage[];

export const cityZones = zonePages.filter((zone) => zone.kind === "city");
export const territoryZones = zonePages.filter((zone) => zone.kind !== "city");

const zoneByName = new Map<string, ZonePage>(
  zonePages.map((zone) => [zone.name, zone] as const),
);

/** Retourne la page d'une zone à partir de son nom, si elle existe. */
export function getZoneByName(name: string): ZonePage | undefined {
  return zoneByName.get(name);
}

function assertUniqueSlugs(
  items: readonly { slug: string }[],
  label: string,
): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.slug)) {
      throw new Error(
        `${label} : le slug "${item.slug}" est utilisé deux fois.`,
      );
    }
    seen.add(item.slug);
  }
}

assertUniqueSlugs(zonePages, "Pages zones");
assertUniqueSlugs(metierPages, "Pages métiers");
