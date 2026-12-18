// Terms of service and privacy policy for GoldCandle Market News and its publishing tool (the "GoldCandle Publisher"
// app registered with TikTok for Developers and the Google Cloud project that uploads to YouTube). Both platforms ask
// for these two addresses on the app's listing. EN and FR say the same thing.

export const newsTermsPath = '/goldcandle/news/terms/';
export const newsPrivacyPath = '/goldcandle/news/privacy/';

const updated = { en: 'Last updated 18 December 2026.', fr: 'Dernière mise à jour : 18 décembre 2026.' };

export const newsLegal = {
  en: {
    crumb: 'GoldCandle',
    terms: {
      title: 'GoldCandle Market News: terms of service',
      description: 'The terms for GoldCandle Market News, the automated World of Warcraft Forever auction house news show on YouTube and TikTok, and for GoldCandle Publisher, the tool that posts it.',
      sections: [
        ['news-terms-what', 'What this covers', [
          'GoldCandle Market News is a short video show about prices on the World of Warcraft Forever auction house, made from the same public price data as the GoldCandle app. Its host, Grix, is a computer-generated character and the voice is synthetic.',
          'GoldCandle Publisher is the software that renders each episode and posts it to the GoldCandle Market News accounts on YouTube and TikTok. It is run by Kevin Caron, in Québec, Canada. These terms cover the show, its videos and the publisher.'
        ]],
        ['news-terms-who', 'Who can connect an account', [
          'GoldCandle Publisher posts only to the GoldCandle Market News accounts that Kevin Caron owns. It does not offer sign-in to the public, and no other person’s YouTube or TikTok account is connected to it. If that ever changes, these terms will be updated first.'
        ]],
        ['news-terms-info', 'Information, not advice', [
          'Episodes describe in-game gold prices for a video game. They are for entertainment and general information, are made automatically from price data and may contain mistakes or be out of date by the time you watch. Nothing in the show is financial advice, and in-game gold has no official real-money value. Buying or selling gold for real money breaks Blizzard’s rules.'
        ]],
        ['news-terms-platforms', 'YouTube and TikTok', [
          'Watching, commenting on or sharing the videos happens on YouTube and TikTok, under their own rules. The publisher uses the YouTube API Services: by using it you also agree to the <a class="text-link" href="https://www.youtube.com/t/terms">YouTube Terms of Service</a>, and the <a class="text-link" href="https://policies.google.com/privacy">Google Privacy Policy</a> applies. TikTok’s <a class="text-link" href="https://www.tiktok.com/legal/page/global/terms-of-service/en">Terms of Service</a> apply to the TikTok videos.'
        ]],
        ['news-terms-use', 'Using the videos', [
          'You may watch, share and link to the videos through the platforms’ own tools. Please do not re-upload them as your own or remove the GoldCandle name. Clips for commentary and reviews are welcome.'
        ]],
        ['news-terms-ip', 'Names and trademarks', [
          'GoldCandle is an independent fan project, not affiliated with or endorsed by Blizzard Entertainment. World of Warcraft and Warcraft are trademarks of Blizzard Entertainment, Inc. Game prices come from Blizzard’s public auction house data.'
        ]],
        ['news-terms-liability', 'No warranty', [
          'The show and the publisher are provided free and as they are, without any warranty. To the extent the law allows, Kevin Caron is not responsible for losses that come from relying on an episode. These terms are governed by the laws of Québec and of Canada.'
        ]],
        ['news-terms-changes', 'Changes', [
          'These terms may change as the show grows. The date below shows the latest version.'
        ]]
      ]
    },
    privacy: {
      title: 'GoldCandle Market News: privacy policy',
      description: 'What GoldCandle Publisher, the tool that posts GoldCandle Market News to YouTube and TikTok, does with data: it keeps only the keys for its own accounts and collects nothing about viewers.',
      sections: [
        ['news-privacy-short', 'In short', [
          'GoldCandle Publisher collects no information about the people who watch GoldCandle Market News. It only holds the access keys that let it post to the show’s own YouTube and TikTok accounts.'
        ]],
        ['news-privacy-accounts', 'Data from YouTube and TikTok', [
          'When the GoldCandle Market News accounts were connected, YouTube and TikTok gave the publisher access keys (OAuth tokens). With TikTok it also receives the account’s basic profile (its ID, display name and picture), which it uses only to check that it is posting to the right account.',
          'The keys are kept as encrypted secrets in GitHub Actions, where the publishing job runs, and are used only to upload new episodes with their titles, descriptions and captions. They are not sold, shared or used for advertising.'
        ]],
        ['news-privacy-viewers', 'Viewers', [
          'Views, likes, comments and follows happen on YouTube and TikTok, which handle that data under their own policies (<a class="text-link" href="https://policies.google.com/privacy">Google</a>, <a class="text-link" href="https://www.tiktok.com/legal/page/global/privacy-policy/en">TikTok</a>). The publisher does not read or store comments, viewer lists or any personal information about viewers.'
        ]],
        ['news-privacy-youtube', 'YouTube API Services', [
          'The publisher uses the YouTube API Services to upload videos. Google’s handling of that data is described in the <a class="text-link" href="https://policies.google.com/privacy">Google Privacy Policy</a>. Access given to the publisher can be removed at any time from the <a class="text-link" href="https://security.google.com/settings/security/permissions">Google security settings page</a>, and TikTok access from the app’s settings under Security and permissions.'
        ]],
        ['news-privacy-keep', 'Keeping and deleting', [
          'The keys are kept while the show is published and are deleted from GitHub when an account is disconnected. Rendered episodes are kept for up to 30 days for checking and then deleted; the videos themselves stay on YouTube and TikTok until they are removed there.'
        ]],
        ['news-privacy-children', 'Children', [
          'The show is not directed at children under 13, and the publisher collects no information from anyone.'
        ]]
      ]
    },
    contact: 'Contact',
    contactText: 'Questions about these terms or this policy: Kevin Caron, through the project Discord or the contact page.',
    contactPage: 'Contact page',
    discord: 'Project Discord',
    other: { terms: 'Terms of service', privacy: 'Privacy policy' },
    updated: updated.en
  },
  fr: {
    crumb: 'GoldCandle',
    terms: {
      title: 'GoldCandle Market News : conditions d’utilisation',
      description: 'Les conditions de GoldCandle Market News, l’émission automatisée sur l’hôtel des ventes de World of Warcraft Forever diffusée sur YouTube et TikTok, et de GoldCandle Publisher, l’outil qui la publie.',
      sections: [
        ['news-terms-what', 'Ce que couvrent ces conditions', [
          'GoldCandle Market News est une courte émission vidéo sur les prix de l’hôtel des ventes de World of Warcraft Forever, faite à partir des mêmes données publiques de prix que l’application GoldCandle. Son animateur, Grix, est un personnage généré par ordinateur et sa voix est synthétique.',
          'GoldCandle Publisher est le logiciel qui produit chaque épisode et le publie sur les comptes YouTube et TikTok de GoldCandle Market News. Il est exploité par Kevin Caron, au Québec (Canada). Ces conditions couvrent l’émission, ses vidéos et l’outil de publication.'
        ]],
        ['news-terms-who', 'Qui peut connecter un compte', [
          'GoldCandle Publisher publie seulement sur les comptes GoldCandle Market News qui appartiennent à Kevin Caron. Il n’offre aucune connexion au public, et aucun autre compte YouTube ou TikTok n’y est relié. Si cela change un jour, ces conditions seront d’abord mises à jour.'
        ]],
        ['news-terms-info', 'De l’information, pas des conseils', [
          'Les épisodes décrivent des prix en or dans un jeu vidéo. Ils servent au divertissement et à l’information générale, sont produits automatiquement à partir des données de prix et peuvent contenir des erreurs ou être dépassés au moment où vous les regardez. Rien dans l’émission n’est un conseil financier, et l’or du jeu n’a aucune valeur officielle en argent réel. Acheter ou vendre de l’or contre de l’argent réel enfreint les règles de Blizzard.'
        ]],
        ['news-terms-platforms', 'YouTube et TikTok', [
          'Regarder, commenter ou partager les vidéos se fait sur YouTube et TikTok, selon leurs propres règles. L’outil de publication utilise les services d’API YouTube : en l’utilisant, vous acceptez aussi les <a class="text-link" href="https://www.youtube.com/t/terms">conditions d’utilisation de YouTube</a>, et les <a class="text-link" href="https://policies.google.com/privacy?hl=fr">règles de confidentialité de Google</a> s’appliquent. Les <a class="text-link" href="https://www.tiktok.com/legal/page/global/terms-of-service/fr">conditions d’utilisation de TikTok</a> s’appliquent aux vidéos TikTok.'
        ]],
        ['news-terms-use', 'Utiliser les vidéos', [
          'Vous pouvez regarder, partager les vidéos et y faire des liens avec les outils des plateformes. Merci de ne pas les republier comme si elles étaient les vôtres ni d’en retirer le nom GoldCandle. Les extraits pour des commentaires ou des critiques sont les bienvenus.'
        ]],
        ['news-terms-ip', 'Noms et marques', [
          'GoldCandle est un projet de fan indépendant, sans lien avec Blizzard Entertainment ni approuvé par elle. World of Warcraft et Warcraft sont des marques de commerce de Blizzard Entertainment, Inc. Les prix viennent des données publiques de l’hôtel des ventes de Blizzard.'
        ]],
        ['news-terms-liability', 'Aucune garantie', [
          'L’émission et l’outil de publication sont offerts gratuitement et tels quels, sans garantie. Dans la mesure permise par la loi, Kevin Caron n’est pas responsable des pertes qui viendraient de la confiance accordée à un épisode. Ces conditions sont régies par les lois du Québec et du Canada.'
        ]],
        ['news-terms-changes', 'Modifications', [
          'Ces conditions peuvent changer à mesure que l’émission grandit. La date ci-dessous indique la dernière version.'
        ]]
      ]
    },
    privacy: {
      title: 'GoldCandle Market News : politique de confidentialité',
      description: 'Ce que fait GoldCandle Publisher, l’outil qui publie GoldCandle Market News sur YouTube et TikTok, avec les données : il garde seulement les clés de ses propres comptes et ne recueille rien sur les spectateurs.',
      sections: [
        ['news-privacy-short', 'En bref', [
          'GoldCandle Publisher ne recueille aucun renseignement sur les personnes qui regardent GoldCandle Market News. Il conserve seulement les clés d’accès qui lui permettent de publier sur les propres comptes YouTube et TikTok de l’émission.'
        ]],
        ['news-privacy-accounts', 'Données de YouTube et de TikTok', [
          'Lors de la connexion des comptes GoldCandle Market News, YouTube et TikTok ont remis à l’outil des clés d’accès (jetons OAuth). TikTok lui transmet aussi le profil de base du compte (identifiant, nom affiché et photo), qui sert seulement à vérifier qu’il publie sur le bon compte.',
          'Les clés sont conservées comme secrets chiffrés dans GitHub Actions, où s’exécute la tâche de publication, et servent seulement à téléverser les nouveaux épisodes avec leurs titres, descriptions et légendes. Elles ne sont ni vendues, ni partagées, ni utilisées pour la publicité.'
        ]],
        ['news-privacy-viewers', 'Spectateurs', [
          'Les vues, mentions J’aime, commentaires et abonnements ont lieu sur YouTube et TikTok, qui traitent ces données selon leurs propres politiques (<a class="text-link" href="https://policies.google.com/privacy?hl=fr">Google</a>, <a class="text-link" href="https://www.tiktok.com/legal/page/global/privacy-policy/fr">TikTok</a>). L’outil ne lit ni ne conserve les commentaires, les listes de spectateurs ou tout renseignement personnel sur eux.'
        ]],
        ['news-privacy-youtube', 'Services d’API YouTube', [
          'L’outil utilise les services d’API YouTube pour téléverser les vidéos. Le traitement de ces données par Google est décrit dans les <a class="text-link" href="https://policies.google.com/privacy?hl=fr">règles de confidentialité de Google</a>. L’accès donné à l’outil peut être retiré en tout temps sur la <a class="text-link" href="https://security.google.com/settings/security/permissions">page des paramètres de sécurité de Google</a>, et celui de TikTok dans les réglages de l’application, sous Sécurité et autorisations.'
        ]],
        ['news-privacy-keep', 'Conservation et suppression', [
          'Les clés sont conservées tant que l’émission est publiée et sont supprimées de GitHub quand un compte est déconnecté. Les épisodes produits sont gardés jusqu’à 30 jours pour vérification, puis supprimés; les vidéos restent sur YouTube et TikTok jusqu’à ce qu’elles y soient retirées.'
        ]],
        ['news-privacy-children', 'Enfants', [
          'L’émission ne s’adresse pas aux enfants de moins de 13 ans, et l’outil ne recueille aucun renseignement sur qui que ce soit.'
        ]]
      ]
    },
    contact: 'Contact',
    contactText: 'Questions sur ces conditions ou cette politique : Kevin Caron, par le Discord du projet ou la page de contact.',
    contactPage: 'Page de contact',
    discord: 'Discord du projet',
    other: { terms: 'Conditions d’utilisation', privacy: 'Politique de confidentialité' },
    updated: updated.fr
  }
};
