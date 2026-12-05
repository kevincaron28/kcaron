// Plain-language guides, written for people rather than for a product page. Each one is general know-how in the
// topic of one of the products, in English and Québec French. Text is trusted HTML written here.
// `related` is the slug of the product page the article ends with. Sections are [heading, [paragraph or ['ul', items]]].

export const articles = [
  {
    slug: 'running-a-wow-guild',
    related: 'guilded',
    en: {
      title: 'How to run a WoW guild that people want to stay in',
      description: 'Ranks, recruiting, communication and activity: practical advice for officers who run a World of Warcraft guild without burning out.',
      intro: 'Most guilds do not break up over loot. They fade because nobody knows what is expected, officers do all the work, or the only time the guild talks is when something goes wrong. These habits keep a guild healthy over months.',
      sections: [
        ['Decide what the guild is for', [
          'Write down in two or three sentences what you want the guild to be: a raiding guild with set nights, a relaxed social guild that runs dungeons together, or a mix. Everything else, from who you recruit to how strict you are about attendance, follows from that sentence. A guild that tries to be everything ends up pleasing nobody.',
          'Put that sentence where new members will read it: the guild message of the day, the Discord welcome channel and the application form. People who know what they are joining are far more likely to stay.'
        ]],
        ['Keep the rank structure small', [
          'A rank only helps if it means something different in practice. Four or five ranks are usually enough: a guild lead, officers, regular members, new members on trial and, if you want one, a rank for alternate characters.',
          'Write down what each rank can do and what it is expected to do. Trial periods work best when they are short and clear, for example two weeks of play together before a new member becomes a regular. Tell people the rule when they join, so a promotion never looks like a favour.'
        ]],
        ['Recruit for fit, not only for level or class', [
          'A full roster of strangers is weaker than a smaller roster of people who enjoy each other. Talk to a recruit before inviting them, ideally in voice, and run a dungeon together if you can. Ask when they usually play, what they want from the game and whether they have been in a guild before.',
          ['ul', [
            'Be honest about your schedule and your expectations. Someone who cannot make a Tuesday raid night should hear that before joining, not three weeks later.',
            'Keep a short list of the roles you actually need. Recruiting a tenth healer for a group that lacks tanks creates frustration.',
            'Welcome new members by name in guild chat and give them one person to ask questions.'
          ]]
        ]],
        ['Spread the work among officers', [
          'Burnout is the quiet killer of guilds. If one person handles recruiting, events, loot rules, the bank and every argument, that person will eventually stop. Give each officer one area they own, such as recruiting, raid scheduling, crafting and bank, or Discord moderation, and make it clear who to ask about what.',
          'Meet briefly and regularly, even if it is only ten minutes of voice chat every couple of weeks. Decisions made together are easier to defend to the rest of the guild.'
        ]],
        ['Communicate in more than one place', [
          'In-game chat is fine for the moment, but it disappears. Use a Discord server or a similar tool for announcements, schedules and longer discussions, and keep a pinned message with the essentials: raid times, loot rules, how to apply, who the officers are. Repeat important news in the guild message of the day so people who log in without opening Discord still see it.',
          'When you make a rule, explain the reason. A rule with a reason gets followed; a rule without one gets argued with.'
        ]],
        ['Handle conflict early and in private', [
          'A small problem, such as a member who keeps pulling early or a loot dispute, grows when it is ignored. Talk to the person directly and calmly, listen to their side and agree on what changes. Keep the conversation out of public chat. If you must remove someone, do it respectfully and say why in one clear sentence.'
        ]],
        ['Measure activity honestly', [
          'Check regularly who has been online, who comes to events and who has not logged in for weeks. The goal is not to punish anyone: it is to know the real size of the guild so that your plans match it. Many guilds keep a list of inactive members and contact them once before removing them, since a short break often just means real life.',
          'Tools can help here. Guilded, for instance, records raid attendance, loot and dungeon runs from the game so officers do not have to keep spreadsheets by hand. Whatever you use, keep the method simple enough that it survives a change of officers.'
        ]],
        ['Celebrate what the guild does', [
          'Mention first kills, level-ups, a rare drop or a hard dungeon finished after many tries. Small recognition builds the sense that the guild is a place worth coming back to, and that is the real reason people stay.'
        ]]
      ]
    },
    fr: {
      title: 'Comment gérer une guilde WoW dont les gens veulent faire partie longtemps',
      description: 'Grades, recrutement, communication et activité : des conseils pratiques pour les officiers qui dirigent une guilde de World of Warcraft sans s’épuiser.',
      intro: 'La plupart des guildes ne se séparent pas à cause du butin. Elles s’éteignent parce que personne ne sait ce qu’on attend de lui, que les officiers font tout le travail, ou que la guilde ne se parle que lorsque quelque chose va mal. Ces habitudes gardent une guilde en santé pendant des mois.',
      sections: [
        ['Décidez à quoi sert la guilde', [
          'Écrivez en deux ou trois phrases ce que la guilde doit être : une guilde de raids avec des soirs fixes, une guilde sociale détendue qui fait des donjons ensemble, ou un mélange. Tout le reste, du recrutement à la rigueur sur la présence, découle de cette phrase. Une guilde qui veut tout être finit par ne satisfaire personne.',
          'Placez cette phrase là où les nouveaux la liront : le message du jour de la guilde, le canal d’accueil du Discord et le formulaire de candidature. Les gens qui savent à quoi ils s’engagent restent beaucoup plus longtemps.'
        ]],
        ['Gardez une structure de grades simple', [
          'Un grade n’est utile que s’il change quelque chose en pratique. Quatre ou cinq grades suffisent généralement : un chef de guilde, des officiers, des membres réguliers, des nouveaux à l’essai et, si vous le voulez, un grade pour les personnages secondaires.',
          'Écrivez ce que chaque grade peut faire et ce qu’on attend de lui. Les périodes d’essai fonctionnent mieux quand elles sont courtes et claires, par exemple deux semaines de jeu ensemble avant qu’un nouveau devienne régulier. Annoncez la règle dès l’arrivée, pour qu’une promotion ne ressemble jamais à une faveur.'
        ]],
        ['Recrutez selon l’affinité, pas seulement le niveau ou la classe', [
          'Une liste complète d’inconnus est plus faible qu’une liste plus petite de gens qui s’apprécient. Parlez à une recrue avant de l’inviter, idéalement en vocal, et faites un donjon avec elle si possible. Demandez quand elle joue d’habitude, ce qu’elle cherche dans le jeu et si elle a déjà fait partie d’une guilde.',
          ['ul', [
            'Soyez honnête sur votre horaire et vos attentes. Quelqu’un qui ne peut pas venir le mardi soir doit l’entendre avant de se joindre à vous, pas trois semaines plus tard.',
            'Gardez une courte liste des rôles dont vous avez vraiment besoin. Recruter un dixième soigneur pour un groupe qui manque de tanks crée de la frustration.',
            'Accueillez les nouveaux par leur nom dans le clavardage de guilde et donnez-leur une personne à qui poser leurs questions.'
          ]]
        ]],
        ['Répartissez le travail entre les officiers', [
          'L’épuisement est le tueur silencieux des guildes. Si une seule personne s’occupe du recrutement, des événements, des règles de butin, de la banque et de chaque dispute, elle finira par arrêter. Donnez à chaque officier un domaine qui lui appartient, comme le recrutement, l’horaire des raids, l’artisanat et la banque ou la modération du Discord, et précisez à qui s’adresser pour quoi.',
          'Rencontrez-vous brièvement et régulièrement, même dix minutes en vocal aux deux semaines. Les décisions prises ensemble se défendent plus facilement devant le reste de la guilde.'
        ]],
        ['Communiquez à plus d’un endroit', [
          'Le clavardage du jeu convient pour l’instant, mais il disparaît. Utilisez un serveur Discord ou un outil semblable pour les annonces, les horaires et les discussions plus longues, et gardez un message épinglé avec l’essentiel : heures de raid, règles de butin, comment postuler, qui sont les officiers. Répétez les nouvelles importantes dans le message du jour de la guilde pour que ceux qui se connectent sans ouvrir Discord les voient aussi.',
          'Quand vous établissez une règle, expliquez la raison. Une règle avec une raison est suivie; une règle sans raison est contestée.'
        ]],
        ['Réglez les conflits tôt et en privé', [
          'Un petit problème, comme un membre qui engage toujours trop tôt ou une dispute de butin, grossit quand on l’ignore. Parlez directement à la personne, calmement, écoutez sa version et entendez-vous sur ce qui change. Gardez la conversation hors du clavardage public. Si vous devez retirer quelqu’un, faites-le avec respect et dites pourquoi en une phrase claire.'
        ]],
        ['Mesurez l’activité honnêtement', [
          'Vérifiez régulièrement qui s’est connecté, qui vient aux événements et qui n’est pas venu depuis des semaines. Le but n’est pas de punir : c’est de connaître la vraie taille de la guilde pour que vos plans y correspondent. Beaucoup de guildes gardent une liste des inactifs et les contactent une fois avant de les retirer, car une courte pause veut souvent simplement dire que la vraie vie a pris le dessus.',
          'Des outils peuvent aider. Guilded, par exemple, enregistre la présence aux raids, le butin et les sorties de donjon à partir du jeu pour que les officiers n’aient pas à tenir des chiffriers à la main. Quel que soit l’outil, gardez une méthode assez simple pour survivre à un changement d’officiers.'
        ]],
        ['Soulignez ce que la guilde accomplit', [
          'Mentionnez les premières victoires sur un boss, les changements de niveau, un objet rare ou un donjon difficile enfin réussi après plusieurs essais. Une petite reconnaissance renforce le sentiment que la guilde est un endroit où l’on a envie de revenir, et c’est la vraie raison pour laquelle les gens restent.'
        ]]
      ]
    }
  },
  {
    slug: 'planning-a-raid-night',
    related: 'guilded',
    en: {
      title: 'Planning a raid night that starts on time',
      description: 'Sign-ups, roles, loot rules and attendance: how raid leaders can organize a World of Warcraft raid night so it runs smoothly.',
      intro: 'A good raid night is mostly decided before anyone zones in. When sign-ups, roles and loot rules are settled in advance, the evening is spent on bosses instead of on arguments and waiting. Here is a routine that works for most groups.',
      sections: [
        ['Fix the schedule and keep it', [
          'Pick raid days and a start time and stay with them. People plan their week around a regular slot, and every change loses a few players. Decide what “start time” means: the time you begin pulling, not the time people begin to log in. Many groups ask players to be in the raid, repaired and buffed fifteen minutes earlier.',
          'Announce the plan for each night a few days ahead, with the instance, the bosses you intend to attempt and the roles you need.'
        ]],
        ['Use sign-ups, and ask for a real answer', [
          'A sign-up is only useful if it is honest. Ask for yes, no or maybe, and for the character and role the player will bring. “Maybe” should be rare. Set a cut-off time, for example the evening before, after which the raid leader finalizes the group and invites substitutes.',
          'Keep a short bench list of reliable players who are happy to fill in, so one absence does not cancel the night.'
        ]],
        ['Balance the group', [
          'Count what the encounters need rather than relying on a fixed formula: tanks, healers, and damage dealers who bring useful buffs, utility or crowd control. Check that the group covers the consumable, curse, poison or disease removal needs of the content. Note down which classes bring which raid-wide buffs so you do not discover a gap in the middle of the first pull.'
        ]],
        ['Agree on loot rules before the first boss', [
          'Disputes over loot cause more raid drama than any boss. Choose one system, write it down and apply it the same way to everyone, officers included. Common approaches:',
          ['ul', [
            '<strong>Master loot or roll-based rules</strong> are simple: need before greed, or a roll for each item. They are quick, but luck decides who benefits and regulars can feel unrewarded.',
            '<strong>Loot councils</strong> let a few officers decide who needs an item most. They can be fair, but only when the criteria are public and the officers explain their choices.',
            '<strong>Points systems</strong> such as EP/GP or DKP reward attendance and effort. A member earns points by showing up, and spends them on items. They need someone to keep the records accurate, which is where a tool that logs raids automatically saves a lot of time.',
            '<strong>Soft reserves</strong> let each player name an item they most want, and the loot is rolled among those who reserved it. They are easy to explain and reward people who come every week.'
          ]],
          'None of these is perfect. The important thing is that everyone knows the rule before the boss dies, and that the rule is not changed in the middle of a night.'
        ]],
        ['Run the night', [
          'Start with a short check: everyone present, repaired, with consumables and the right talents. Explain each new boss in a minute or two, name who handles which task, and let the group try. After a wipe, say what went wrong in one sentence and move on. Long post-mortems drain energy; a short note of what to change is enough.',
          'Take breaks. A five-minute pause before a long encounter does more for focus than pushing through.'
        ]],
        ['Record attendance and kills', [
          'Write down who was there and which bosses fell. Attendance records decide promotions, loot points and who is invited when spots are limited, so they have to be accurate. Doing it by memory fails quickly; either a simple spreadsheet or a tool that records it for you works, as long as it is done every night.'
        ]],
        ['Finish well', [
          'End on time, thank people and post a short recap with the bosses killed, next week’s plan and any loot decisions. A group that finishes a night feeling it went well comes back the next week.'
        ]]
      ]
    },
    fr: {
      title: 'Planifier une soirée de raid qui commence à l’heure',
      description: 'Inscriptions, rôles, règles de butin et présence : comment les chefs de raid peuvent organiser une soirée de raid de World of Warcraft sans accroc.',
      intro: 'Une bonne soirée de raid se décide surtout avant que personne n’entre dans l’instance. Quand les inscriptions, les rôles et les règles de butin sont réglés d’avance, la soirée sert aux boss plutôt qu’aux discussions et à l’attente. Voici une routine qui convient à la plupart des groupes.',
      sections: [
        ['Fixez l’horaire et gardez-le', [
          'Choisissez les jours et l’heure de départ, puis tenez-vous-y. Les gens organisent leur semaine autour d’un horaire régulier, et chaque changement fait perdre quelques joueurs. Précisez ce que veut dire « l’heure de départ » : l’heure à laquelle on commence à engager, pas celle où les gens commencent à se connecter. Plusieurs groupes demandent d’être dans le raid, réparé et avec ses bonus quinze minutes plus tôt.',
          'Annoncez le plan de chaque soirée quelques jours d’avance, avec l’instance, les boss que vous voulez tenter et les rôles recherchés.'
        ]],
        ['Utilisez des inscriptions et demandez une vraie réponse', [
          'Une inscription n’est utile que si elle est honnête. Demandez oui, non ou peut-être, ainsi que le personnage et le rôle que le joueur apportera. Le « peut-être » doit rester rare. Fixez une heure limite, par exemple la veille au soir, après laquelle le chef de raid finalise le groupe et invite les remplaçants.',
          'Gardez une courte liste de réservistes fiables, contents de dépanner, pour qu’une absence n’annule pas la soirée.'
        ]],
        ['Équilibrez le groupe', [
          'Comptez ce que les combats exigent plutôt que de suivre une formule fixe : tanks, soigneurs et dégâts qui apportent des bonus, de l’utilité ou du contrôle de foule. Vérifiez que le groupe couvre les besoins de dissipation des malédictions, poisons ou maladies du contenu. Notez quelles classes apportent quels bonus de raid pour ne pas découvrir un trou au milieu du premier engagement.'
        ]],
        ['Entendez-vous sur le butin avant le premier boss', [
          'Les disputes de butin causent plus de drames en raid que n’importe quel boss. Choisissez un système, écrivez-le et appliquez-le de la même façon à tous, officiers compris. Quelques approches courantes :',
          ['ul', [
            '<strong>Le butin au maître ou aux jets de dés</strong> est simple : besoin avant cupidité, ou un jet par objet. C’est rapide, mais la chance décide et les réguliers peuvent se sentir mal récompensés.',
            '<strong>Les conseils de butin</strong> laissent quelques officiers décider qui a le plus besoin d’un objet. Ils peuvent être justes, mais seulement si les critères sont publics et que les officiers expliquent leurs choix.',
            '<strong>Les systèmes de points</strong> comme EP/GP ou DKP récompensent la présence et l’effort. Un membre gagne des points en venant et les dépense sur des objets. Il faut quelqu’un pour tenir les registres à jour, et c’est là qu’un outil qui enregistre les raids automatiquement fait gagner beaucoup de temps.',
            '<strong>Les réserves souples</strong> permettent à chaque joueur de nommer l’objet qu’il souhaite le plus, et le butin est tiré au sort parmi ceux qui l’ont réservé. Elles sont faciles à expliquer et récompensent ceux qui viennent chaque semaine.'
          ]],
          'Aucun n’est parfait. L’important, c’est que tout le monde connaisse la règle avant la mort du boss et qu’elle ne change pas au milieu d’une soirée.'
        ]],
        ['Menez la soirée', [
          'Commencez par une courte vérification : tout le monde est là, réparé, avec ses consommables et les bons talents. Expliquez chaque nouveau boss en une ou deux minutes, nommez qui s’occupe de quelle tâche et laissez le groupe essayer. Après une défaite, dites en une phrase ce qui a mal tourné et passez à autre chose. Les longs bilans épuisent; une courte note sur ce qu’il faut changer suffit.',
          'Prenez des pauses. Cinq minutes avant un long combat aident plus la concentration que de forcer la cadence.'
        ]],
        ['Notez la présence et les victoires', [
          'Écrivez qui était là et quels boss sont tombés. Les registres de présence déterminent les promotions, les points de butin et qui est invité quand les places sont limitées : ils doivent donc être exacts. Se fier à la mémoire échoue vite; un simple chiffrier ou un outil qui enregistre pour vous fonctionne, pourvu que ce soit fait chaque soir.'
        ]],
        ['Terminez bien', [
          'Finissez à l’heure, remerciez les gens et publiez un court résumé : boss vaincus, plan de la semaine prochaine et décisions de butin. Un groupe qui termine une soirée en sentant qu’elle s’est bien passée revient la semaine suivante.'
        ]]
      ]
    }
  },
  {
    slug: 'reading-pokemon-card-prices',
    related: 'cardstead',
    en: {
      title: 'How to read Pokémon card prices without overpaying',
      description: 'Sold prices versus asking prices, condition, printings and grading: a practical guide to understanding what a Pokémon card is really worth.',
      intro: 'Two copies of the same card can sell for very different amounts. Before you buy, sell or trade, it helps to know what a price is actually telling you. These are the points that matter most.',
      sections: [
        ['Sold prices and asking prices are different things', [
          'An asking price is what a seller hopes to get. A sold price is what a buyer actually paid. Listings can sit unsold for months at an optimistic number, so asking prices tend to run higher than the real market. When you want to know what a card is worth, look first at recent sales, and treat asking prices as an upper reference, useful for seeing what is currently available and at what cost.',
          'Good price tools label which one they show. If a page just says “price” without saying where it comes from or when it was recorded, be careful.'
        ]],
        ['Condition changes the price a lot', [
          'Cards are commonly described as near mint, lightly played, moderately played, heavily played or damaged. Whitening on the edges, scratches on the surface, bent corners and creases all lower the value. A near mint copy can be worth much more than a moderately played one, and the gap is usually larger for expensive cards.',
          'Always compare like with like. A near mint price applied to a card you hold in lightly played condition will make it look more valuable than it is, and the reverse is true when you shop.'
        ]],
        ['Check the exact printing', [
          'The same Pokémon often appears in many sets and in several versions: standard, reverse holo, holo, first edition, special illustration and promotional printings. Each has its own market. Look at the set name and the card number printed at the bottom of the card, such as 4/102, instead of searching only by the Pokémon’s name. Language matters too: Japanese, English and French cards of the same design are priced separately.'
        ]],
        ['Graded cards are a separate market', [
          'Cards graded by an outside company are sealed in a plastic case with a numerical grade. A higher grade can multiply the price, and the grading company matters as well. Do not compare the price of a graded card with ungraded copies of the same card. Find sales of the same company and the same grade.'
        ]],
        ['Mind the currency and the fees', [
          'A lot of the biggest price sources list in US dollars or euros. If you buy in Canada, convert at a current rate and add shipping, any duties or taxes and the seller’s fees if you are selling. A card that looks cheap in one currency can end up costing more than a local listing once those are included. Cardstead, for example, converts sold prices to Canadian dollars with the Bank of Canada rate so the number matches what you will actually spend.'
        ]],
        ['Look at the trend, not just today', [
          'Prices move with new set releases, tournament results, reprints and the popularity of a Pokémon. A single day’s price can be a spike. Look at a week, a month or a year of history. If a card jumped sharply, waiting a little often brings it back down, and if it has been steady for months you can be more confident that the number is fair.'
        ]],
        ['A short checklist before you buy', [
          ['ul', [
            'Is the price a sold price or an asking price, and from when?',
            'Do the set, card number, language and printing match exactly?',
            'Is the condition the same as the one in the price you are comparing to?',
            'Does the total, with conversion, shipping and taxes, still look good?',
            'Is the card at an unusual high or low compared with its recent history?'
          ]],
          'Taking half a minute for these questions prevents most expensive mistakes.'
        ]]
      ]
    },
    fr: {
      title: 'Comment lire les prix des cartes Pokémon sans payer trop cher',
      description: 'Prix de vente et prix demandés, état, éditions et cotation : un guide pratique pour comprendre ce que vaut vraiment une carte Pokémon.',
      intro: 'Deux exemplaires de la même carte peuvent se vendre à des prix très différents. Avant d’acheter, de vendre ou d’échanger, il vaut mieux savoir ce qu’un prix vous dit réellement. Voici les points les plus importants.',
      sections: [
        ['Prix vendu et prix demandé sont deux choses différentes', [
          'Un prix demandé est ce qu’un vendeur espère obtenir. Un prix vendu est ce qu’un acheteur a réellement payé. Une annonce peut rester invendue pendant des mois à un chiffre optimiste : les prix demandés sont donc souvent plus élevés que le vrai marché. Pour savoir ce que vaut une carte, regardez d’abord les ventes récentes et traitez les prix demandés comme une référence haute, utile pour voir ce qui est offert et à quel coût.',
          'Un bon outil de prix indique lequel il affiche. Si une page affiche simplement « prix » sans dire d’où il vient ni quand il a été relevé, soyez prudent.'
        ]],
        ['L’état change beaucoup le prix', [
          'On décrit couramment les cartes comme quasi neuves, légèrement jouées, modérément jouées, très jouées ou endommagées. Du blanchiment sur les bords, des éraflures sur la surface, des coins pliés et des plis font baisser la valeur. Un exemplaire quasi neuf peut valoir beaucoup plus qu’un exemplaire modérément joué, et l’écart est généralement plus grand pour les cartes chères.',
          'Comparez toujours des choses comparables. Appliquer un prix « quasi neuf » à une carte légèrement jouée la fait paraître plus précieuse qu’elle ne l’est, et l’inverse est vrai quand vous achetez.'
        ]],
        ['Vérifiez l’édition exacte', [
          'Un même Pokémon apparaît souvent dans plusieurs extensions et en plusieurs versions : standard, reverse holo, holo, première édition, illustration spéciale et éditions promotionnelles. Chacune a son propre marché. Regardez le nom de l’extension et le numéro imprimé au bas de la carte, comme 4/102, plutôt que de chercher seulement par le nom du Pokémon. La langue compte aussi : les cartes japonaises, anglaises et françaises du même dessin ont des prix distincts.'
        ]],
        ['Les cartes cotées forment un marché à part', [
          'Les cartes cotées par une entreprise externe sont scellées dans un boîtier de plastique avec une note chiffrée. Une note plus élevée peut multiplier le prix, et l’entreprise de cotation compte aussi. Ne comparez pas le prix d’une carte cotée avec celui d’exemplaires non cotés. Cherchez des ventes de la même entreprise et de la même note.'
        ]],
        ['Attention à la devise et aux frais', [
          'Beaucoup des plus grandes sources de prix affichent en dollars américains ou en euros. Si vous achetez au Canada, convertissez au taux actuel et ajoutez la livraison, les droits ou taxes éventuels et, si vous vendez, les frais du vendeur. Une carte qui semble bon marché dans une devise peut finir par coûter plus cher qu’une annonce locale une fois tout cela compté. Cardstead, par exemple, convertit les prix vendus en dollars canadiens avec le taux de la Banque du Canada pour que le chiffre corresponde à ce que vous dépenserez vraiment.'
        ]],
        ['Regardez la tendance, pas seulement aujourd’hui', [
          'Les prix bougent avec la sortie de nouvelles extensions, les résultats de tournois, les réimpressions et la popularité d’un Pokémon. Le prix d’une seule journée peut être un pic. Regardez une semaine, un mois ou un an d’historique. Si une carte a fortement grimpé, attendre un peu la fait souvent redescendre, et si elle est stable depuis des mois, vous pouvez être plus confiant que le chiffre est juste.'
        ]],
        ['Une courte liste avant d’acheter', [
          ['ul', [
            'Le prix est-il un prix vendu ou un prix demandé, et de quand date-t-il?',
            'L’extension, le numéro, la langue et l’édition correspondent-ils exactement?',
            'L’état est-il le même que celui du prix auquel vous comparez?',
            'Le total, avec la conversion, la livraison et les taxes, est-il encore intéressant?',
            'La carte est-elle à un sommet ou à un creux inhabituel par rapport à son historique récent?'
          ]],
          'Prendre une demi-minute pour ces questions évite la plupart des erreurs coûteuses.'
        ]]
      ]
    }
  },
  {
    slug: 'auction-house-price-basics',
    related: 'goblin-ledger',
    en: {
      title: 'Auction house price basics: reading a chart before you buy or sell',
      description: 'Market value, listed quantity, averages and flipping risk: how to read World of Warcraft auction house price charts with a clear head.',
      intro: 'The auction house looks simple: list an item, someone buys it. In practice prices move all day, and a chart can tell you whether today’s price is normal or a trap. This guide explains the ideas behind reading one.',
      sections: [
        ['What a price on the auction house means', [
          'The listed price of an item is only one seller’s hope. What matters for your decision is where most of the quantity is listed and what recent buyers accepted. A single very cheap listing can be a mistake by the seller, and a single very expensive one can be bait. Look at the lowest few listings and at the total quantity available at each price.'
        ]],
        ['Market value versus the lowest price', [
          'Many tools show a market value, a kind of average of recent prices, next to the lowest current listing. When the lowest price sits well under the market value, the item may be on sale. When it sits well above, supply is thin or sellers are being greedy. Neither tells you the right move on its own, but the gap is a useful signal.'
        ]],
        ['Quantity matters as much as price', [
          'On a chart, the bars under the price line usually show how many were listed. A price that rises while quantity falls is usually real demand: the cheap stock is being bought up. A price that rises while quantity grows can be a few sellers testing the market, and it often falls back. Watch both together.'
        ]],
        ['Use time frames to avoid noise', [
          'Short time frames such as an hour or a day show how the market reacts to events. Longer ones, a week or more, show the normal range. Compare the current price with the range of the last week before deciding it is cheap or expensive. Prices often repeat a weekly rhythm, with more demand around raid nights and when new content arrives.'
        ]],
        ['Averages, bands and indicators', [
          'A moving average smooths a chart so you can see the direction. Bollinger bands draw a range around that average; a price touching the outer band is unusual but not automatically a signal to act. Indicators such as RSI and MACD come from stock trading and describe momentum. They can help you describe a chart, but on a small game market they can also mislead, so treat them as a second opinion and not a rule.'
        ]],
        ['Flipping: buy low, sell high, with risks', [
          'Flipping means buying an item below its usual price and relisting it higher. It can work, but remember the costs and the risks:',
          ['ul', [
            'The auction house takes a cut of every sale, and a listing deposit is lost if the item does not sell. Do the math after the cut, not before.',
            'Another seller may undercut you before your item sells, so your expected price is lower than the one you listed at.',
            'Prices can drop while you wait, especially after an update that adds a new source of the item.',
            'Do not put all your gold into one item. Spread small amounts and learn what actually sells.'
          ]]
        ]],
        ['Differences between auction houses', [
          'Different realm groups and factions can have different prices for the same item, since each has its own players and supply. Comparing two houses can show an opportunity, but moving goods between them may be limited or costly, so check that the difference is large enough to survive the costs.'
        ]],
        ['A simple routine', [
          'Pick a short watchlist of items you know, such as herbs, ores or consumables you use yourself. Check them at similar times for a week to learn their normal range. Buy only when the price is clearly under that range and sell when it is clearly above. Goblin Ledger charts the official auction house data for WoW Forever hourly to make this kind of routine easier, but the habit matters more than the tool.'
        ]]
      ]
    },
    fr: {
      title: 'Bases des prix à l’hôtel des ventes : lire un graphique avant d’acheter ou de vendre',
      description: 'Valeur marchande, quantité offerte, moyennes et risques de la revente : comment lire les graphiques de prix de l’hôtel des ventes de World of Warcraft avec lucidité.',
      intro: 'L’hôtel des ventes semble simple : on met un objet en vente, quelqu’un l’achète. En pratique, les prix bougent toute la journée, et un graphique peut vous dire si le prix du jour est normal ou un piège. Ce guide explique les idées derrière cette lecture.',
      sections: [
        ['Ce que signifie un prix à l’hôtel des ventes', [
          'Le prix affiché d’un objet n’est que l’espoir d’un vendeur. Pour décider, ce qui compte, c’est où se trouve la plus grande partie de la quantité offerte et ce que les acheteurs récents ont accepté. Une seule annonce très bon marché peut être une erreur du vendeur, et une seule annonce très chère peut être un appât. Regardez les quelques annonces les moins chères et la quantité totale offerte à chaque prix.'
        ]],
        ['Valeur marchande et prix le plus bas', [
          'Beaucoup d’outils affichent une valeur marchande, une sorte de moyenne des prix récents, à côté de l’annonce actuelle la moins chère. Quand le prix le plus bas est bien sous la valeur marchande, l’objet est peut-être en solde. Quand il est bien au-dessus, l’offre est mince ou les vendeurs sont gourmands. Ni l’un ni l’autre ne dicte la bonne décision à lui seul, mais l’écart est un signal utile.'
        ]],
        ['La quantité compte autant que le prix', [
          'Sur un graphique, les barres sous la courbe de prix montrent généralement combien d’exemplaires étaient offerts. Un prix qui monte pendant que la quantité baisse reflète généralement une vraie demande : le stock bon marché est acheté. Un prix qui monte pendant que la quantité augmente peut être quelques vendeurs qui testent le marché, et il retombe souvent. Surveillez les deux ensemble.'
        ]],
        ['Utilisez les périodes pour éviter le bruit', [
          'Les courtes périodes, comme une heure ou une journée, montrent la réaction du marché aux événements. Les plus longues, une semaine ou plus, montrent la fourchette normale. Comparez le prix actuel à la fourchette de la dernière semaine avant de le juger bon marché ou cher. Les prix suivent souvent un rythme hebdomadaire, avec plus de demande autour des soirs de raid et à l’arrivée d’un nouveau contenu.'
        ]],
        ['Moyennes, bandes et indicateurs', [
          'Une moyenne mobile lisse un graphique pour en voir la direction. Les bandes de Bollinger tracent une fourchette autour de cette moyenne; un prix qui touche la bande extérieure est inhabituel, mais n’est pas automatiquement un signal d’agir. Des indicateurs comme le RSI et le MACD viennent de la bourse et décrivent l’élan. Ils peuvent aider à décrire un graphique, mais sur un petit marché de jeu ils peuvent aussi tromper : voyez-les comme une deuxième opinion, pas comme une règle.'
        ]],
        ['La revente : acheter bas, vendre haut, avec des risques', [
          'Revendre, c’est acheter un objet sous son prix habituel et le remettre en vente plus haut. Ça peut marcher, mais gardez en tête les coûts et les risques :',
          ['ul', [
            'L’hôtel des ventes prélève une part de chaque vente, et le dépôt d’annonce est perdu si l’objet ne se vend pas. Faites le calcul après la part prélevée, pas avant.',
            'Un autre vendeur peut vous sous-coter avant que votre objet se vende : votre prix attendu est donc plus bas que celui de votre annonce.',
            'Les prix peuvent baisser pendant que vous attendez, surtout après une mise à jour qui ajoute une nouvelle source de l’objet.',
            'Ne mettez pas tout votre or dans un seul objet. Répartissez de petites sommes et apprenez ce qui se vend vraiment.'
          ]]
        ]],
        ['Les différences entre les hôtels des ventes', [
          'Des groupes de royaumes et des factions différents peuvent avoir des prix différents pour le même objet, puisque chacun a ses joueurs et son offre. Comparer deux hôtels peut révéler une occasion, mais déplacer des biens de l’un à l’autre peut être limité ou coûteux : vérifiez que l’écart est assez grand pour survivre aux coûts.'
        ]],
        ['Une routine simple', [
          'Choisissez une courte liste de suivi d’objets que vous connaissez, comme des herbes, des minerais ou des consommables que vous utilisez vous-même. Consultez-les à des moments semblables pendant une semaine pour apprendre leur fourchette normale. N’achetez que lorsque le prix est nettement sous cette fourchette et ne vendez que lorsqu’il est nettement au-dessus. Goblin Ledger affiche en graphiques, chaque heure, les données officielles de l’hôtel des ventes de WoW Forever pour faciliter cette routine, mais l’habitude compte plus que l’outil.'
        ]]
      ]
    }
  },
  {
    slug: 'smoother-live-stream',
    related: 'lantern-deck',
    en: {
      title: 'A scene and audio checklist for a smoother live stream',
      description: 'Scenes, audio levels, safe transitions and a pre-show routine: practical habits that make a live stream look and sound professional.',
      intro: 'Viewers forgive a modest setup, but they leave quickly when the sound cuts out or the wrong scene is on screen. Most live-stream accidents come from a few repeatable causes, and most of them can be prevented with a routine.',
      sections: [
        ['Plan your scenes before you go live', [
          'A scene is a saved layout of what viewers see: your camera, your game or screen, overlays and text. Most streams need only a handful:',
          ['ul', [
            'A <strong>starting soon</strong> scene, so the stream does not begin with a blank screen.',
            'A <strong>main</strong> scene with your content and, if you use one, your camera.',
            'A <strong>be right back</strong> scene for interruptions, with muted or background audio.',
            'An <strong>ending</strong> scene that says thanks and where to find you next.'
          ]],
          'Give scenes clear names and keep them consistent between streams. Clear names make it much harder to click the wrong one when you are busy.'
        ]],
        ['Set audio levels once, then check them', [
          'Audio is more important than video. People tolerate a lower resolution, but not a muffled voice or a game that drowns you out. Speak at your normal volume and set your microphone so that it peaks comfortably below the maximum, with no clipping. Then bring the game or music down so that your voice sits clearly on top.',
          'Listen to a recording of your own test, using headphones, not only the preview. Differences between what you hear live and what viewers hear are the usual source of complaints.'
        ]],
        ['Know your mute state', [
          'The most common mistake is talking while muted, or leaving a microphone open when you step away. Make the state obvious: a mute indicator you can see at a glance, or a control that shows the current state. A physical control, such as a button on a phone or tablet next to your screen, is faster than looking for a window while you are mid-sentence.'
        ]],
        ['Use a rehearsal before the real thing', [
          'Run through your scene changes with the stream offline. Click through each scene, mute and unmute, and check that every source shows up. A two-minute rehearsal catches missing sources, wrong audio inputs and scenes that no longer match what you set up last week.'
        ]],
        ['Make interruptions easy', [
          'Real life interrupts streams: a delivery, a pet, a phone call. Prepare for it in advance with one action that does what you need. For example, a single control that switches to the be right back scene and mutes the microphone together means you cannot forget one of the steps. Lantern Deck is built around this idea for TikTok LIVE Studio, with multi-step buttons that run on your phone or tablet, but the principle applies to any setup.'
        ]],
        ['Keep the connection stable', [
          'Use a wired connection if you can. If you use Wi-Fi, stay close to the router and avoid large downloads while you stream. Choose a bitrate that your upload speed can sustain with room to spare, because a stable lower quality beats a high quality that stutters.'
        ]],
        ['Before you go live: a checklist', [
          ['ul', [
            'Close programs and notifications that could show private information on screen.',
            'Check that the microphone, the game audio and any music each have the right level.',
            'Confirm the title, the category and the starting scene.',
            'Have water and what you need nearby so you do not have to leave.',
            'After the stream, watch a few minutes of the recording to note what to improve.'
          ]]
        ]]
      ]
    },
    fr: {
      title: 'Une liste de vérification des scènes et du son pour une diffusion en direct plus fluide',
      description: 'Scènes, niveaux sonores, transitions sûres et routine d’avant-diffusion : des habitudes pratiques pour que votre diffusion en direct ait l’air professionnelle.',
      intro: 'Les spectateurs pardonnent une installation modeste, mais ils partent vite quand le son coupe ou que la mauvaise scène s’affiche. La plupart des accidents en direct ont quelques causes qui reviennent, et une routine permet d’en éviter la majorité.',
      sections: [
        ['Planifiez vos scènes avant de passer en direct', [
          'Une scène est une disposition enregistrée de ce que voient les spectateurs : votre caméra, votre jeu ou votre écran, des incrustations et du texte. La plupart des diffusions n’ont besoin que de quelques scènes :',
          ['ul', [
            'Une scène <strong>bientôt en ondes</strong>, pour que la diffusion ne commence pas sur un écran vide.',
            'Une scène <strong>principale</strong> avec votre contenu et, si vous en utilisez une, votre caméra.',
            'Une scène <strong>je reviens</strong> pour les interruptions, avec le son coupé ou en arrière-plan.',
            'Une scène de <strong>fin</strong> qui remercie et indique où vous retrouver.'
          ]],
          'Donnez aux scènes des noms clairs et gardez-les cohérents d’une diffusion à l’autre. Des noms clairs rendent beaucoup plus difficile de cliquer sur la mauvaise quand vous êtes occupé.'
        ]],
        ['Réglez le son une fois, puis vérifiez', [
          'Le son est plus important que l’image. Les gens tolèrent une résolution plus basse, mais pas une voix étouffée ni un jeu qui vous enterre. Parlez à votre volume normal et réglez votre micro pour que les pointes restent confortablement sous le maximum, sans saturation. Baissez ensuite le jeu ou la musique pour que votre voix ressorte nettement.',
          'Écoutez un enregistrement de votre propre essai, avec un casque, et pas seulement l’aperçu. Les écarts entre ce que vous entendez en direct et ce qu’entendent les spectateurs sont la source habituelle des plaintes.'
        ]],
        ['Sachez toujours si vous êtes en sourdine', [
          'L’erreur la plus courante est de parler en sourdine, ou de laisser un micro ouvert en s’éloignant. Rendez l’état évident : un indicateur de sourdine visible d’un coup d’œil, ou une commande qui affiche l’état actuel. Une commande physique, comme un bouton sur un téléphone ou une tablette à côté de votre écran, est plus rapide que de chercher une fenêtre en pleine phrase.'
        ]],
        ['Faites une répétition avant le vrai direct', [
          'Passez en revue vos changements de scène avec la diffusion hors ligne. Cliquez sur chaque scène, activez et coupez le son, et vérifiez que chaque source s’affiche. Deux minutes de répétition attrapent les sources manquantes, les mauvaises entrées audio et les scènes qui ne correspondent plus à ce que vous aviez configuré la semaine dernière.'
        ]],
        ['Facilitez les interruptions', [
          'La vraie vie interrompt les diffusions : une livraison, un animal, un appel. Préparez-vous d’avance avec une seule action qui fait ce qu’il faut. Par exemple, une commande unique qui passe à la scène « je reviens » et coupe le micro en même temps vous évite d’oublier une des étapes. Lantern Deck est conçu autour de cette idée pour TikTok LIVE Studio, avec des boutons à plusieurs étapes sur votre téléphone ou votre tablette, mais le principe s’applique à n’importe quelle installation.'
        ]],
        ['Gardez une connexion stable', [
          'Utilisez une connexion filaire si vous le pouvez. En Wi-Fi, restez près du routeur et évitez les gros téléchargements pendant la diffusion. Choisissez un débit que votre vitesse d’envoi peut soutenir avec une marge, car une qualité plus basse mais stable vaut mieux qu’une haute qualité qui saccade.'
        ]],
        ['Avant de passer en direct : une liste', [
          ['ul', [
            'Fermez les programmes et les notifications qui pourraient afficher des renseignements privés à l’écran.',
            'Vérifiez que le micro, le son du jeu et la musique ont chacun le bon niveau.',
            'Confirmez le titre, la catégorie et la scène de départ.',
            'Gardez de l’eau et ce qu’il vous faut à portée pour ne pas avoir à partir.',
            'Après la diffusion, regardez quelques minutes de l’enregistrement pour noter ce qu’il faut améliorer.'
          ]]
        ]]
      ]
    }
  },
  {
    slug: 'preparing-for-a-fishing-tournament',
    related: 'pied-marin',
    en: {
      title: 'Preparing for a fishing tournament: a practical guide for anglers in Québec',
      description: 'How to choose a tournament, prepare your boat and gear, plan the day and respect the rules, for pike, bass and walleye anglers.',
      intro: 'A first tournament can feel intimidating, but most of the work is preparation. Choosing the right event, knowing the rules and keeping your gear in order matter more than any single lure. This guide covers the general steps; always follow the instructions of the organizer and the current regulations.',
      sections: [
        ['Choose a tournament that fits you', [
          'Tournaments differ a lot. Some are open to anyone with a boat and an entry fee, others are club events, and some are for a single species. Look at the species, the season, the format (weight, length or number of fish), the entry fee and the region. A local event on a lake you already know is a good first choice, since you can spend your time on the fishing rather than on finding your way.',
          'Directories of events, such as the tournament guide on piedmarinfishing.com, let you filter by season, species and region and give you a link to the organizer for the exact details.'
        ]],
        ['Read the rules before you register', [
          'Every tournament has its own rules: how fish are measured or weighed, how many may be kept, whether fish must be released alive, start and finish times and what counts as a valid catch. Penalties for late weigh-ins or dead fish can wipe out a good day. Read the rules twice and ask the organizer if anything is unclear.',
          'Fishing is also regulated by the province. Make sure you hold the licence or permit required for where and what you fish, and check the current regulations for the species, size and limits. Ask the organizer if any tournament permit applies.'
        ]],
        ['Get the boat and equipment ready', [
          ['ul', [
            'Check the motor, the battery, the electronics and the trailer a few days before, not the morning of.',
            'Bring the required safety equipment for everyone on board, including a life jacket for each person.',
            'Organize your tackle by technique so you can find it quickly, and replace old line.',
            'Keep the live well or the way you keep fish in good working order, since fish condition often matters for scoring.',
            'Pack water, food, sun protection, rain gear and a first-aid kit.'
          ]]
        ]],
        ['Study the water and the weather', [
          'If you can, visit the lake before the event. Note launches, shallow areas, structure and where other boats gather. A map and a depth finder help, but also learn the hazards, such as rocks and weed beds, that you might hit at speed. Check the forecast for wind and temperature, because they change where fish are and how safe it is to travel across open water.',
          'Different species and seasons call for different approaches. In general, fish move with water temperature and food, so ask yourself what the fish are likely to be doing at that time of year and choose spots and presentations accordingly.'
        ]],
        ['Plan your day', [
          'Decide your first spots and a backup in case they are crowded. Give yourself a margin on the return trip so you are never rushing to the weigh-in. Keep a log of where you caught fish and on what, which is useful both during the day and for the next event.'
        ]],
        ['Care for the fish', [
          'Handle fish with wet hands, support their body and keep them out of the water as briefly as possible. If the event requires live release, treat the livewell as the most important piece of equipment: keep the water cool and aerated and avoid overcrowding. Healthy fish go back to the lake and make future events possible.'
        ]],
        ['Be a good competitor', [
          'Respect other boats, give them space and follow the right of way. Share information if the rules allow it, congratulate the winners and help clean the launch area. People remember how you behaved long after they forget the results.'
        ]]
      ]
    },
    fr: {
      title: 'Se préparer pour un tournoi de pêche : un guide pratique pour les pêcheurs du Québec',
      description: 'Comment choisir un tournoi, préparer son bateau et son équipement, planifier la journée et respecter les règles, pour les pêcheurs de brochet, de bar et de doré.',
      intro: 'Un premier tournoi peut sembler intimidant, mais l’essentiel du travail est la préparation. Bien choisir l’événement, connaître les règles et garder son équipement en ordre comptent plus qu’un leurre en particulier. Ce guide couvre les étapes générales; suivez toujours les consignes de l’organisateur et la réglementation en vigueur.',
      sections: [
        ['Choisissez un tournoi qui vous convient', [
          'Les tournois varient beaucoup. Certains sont ouverts à toute personne avec un bateau et des frais d’inscription, d’autres sont des événements de club, et certains visent une seule espèce. Regardez l’espèce, la saison, le format (poids, longueur ou nombre de poissons), les frais d’inscription et la région. Un événement local sur un lac que vous connaissez déjà est un bon premier choix : vous pouvez consacrer votre temps à la pêche plutôt qu’à vous repérer.',
          'Des répertoires d’événements, comme le guide des tournois de piedmarinfishing.com, permettent de filtrer par saison, espèce et région et donnent un lien vers l’organisateur pour les détails exacts.'
        ]],
        ['Lisez les règles avant de vous inscrire', [
          'Chaque tournoi a ses propres règles : comment les poissons sont mesurés ou pesés, combien peuvent être gardés, s’ils doivent être remis à l’eau vivants, les heures de départ et de retour et ce qui constitue une prise valide. Les pénalités pour une pesée en retard ou un poisson mort peuvent effacer une belle journée. Lisez les règles deux fois et demandez à l’organisateur si quelque chose n’est pas clair.',
          'La pêche est aussi réglementée par la province. Assurez-vous de détenir le permis requis pour l’endroit et l’espèce, et vérifiez la réglementation en vigueur pour l’espèce, la taille et les limites. Demandez à l’organisateur si un permis de tournoi s’applique.'
        ]],
        ['Préparez le bateau et l’équipement', [
          ['ul', [
            'Vérifiez le moteur, la batterie, l’électronique et la remorque quelques jours avant, pas le matin même.',
            'Apportez l’équipement de sécurité obligatoire pour tous à bord, dont un gilet de sauvetage par personne.',
            'Rangez votre équipement par technique pour le trouver vite, et remplacez la vieille ligne.',
            'Gardez le vivier ou votre façon de conserver les poissons en bon état, car la condition des poissons compte souvent dans le pointage.',
            'Emportez de l’eau, de la nourriture, une protection solaire, des vêtements de pluie et une trousse de premiers soins.'
          ]]
        ]],
        ['Étudiez le plan d’eau et la météo', [
          'Si vous le pouvez, visitez le lac avant l’événement. Repérez les mises à l’eau, les hauts-fonds, les structures et les endroits où se rassemblent les autres bateaux. Une carte et un sonar aident, mais apprenez aussi les dangers, comme les roches et les herbiers, que vous pourriez heurter à vitesse. Consultez les prévisions de vent et de température, car elles changent la position des poissons et la sécurité des traversées en eau libre.',
          'Les espèces et les saisons demandent des approches différentes. En général, les poissons se déplacent selon la température de l’eau et la nourriture : demandez-vous ce qu’ils font probablement à cette période de l’année et choisissez vos endroits et vos présentations en conséquence.'
        ]],
        ['Planifiez votre journée', [
          'Décidez de vos premiers endroits et d’un plan B au cas où ils seraient bondés. Prévoyez une marge pour le retour afin de ne jamais courir vers la pesée. Tenez un journal des endroits et des leurres où vous avez pris des poissons : c’est utile pendant la journée et pour le prochain événement.'
        ]],
        ['Prenez soin des poissons', [
          'Manipulez les poissons avec les mains mouillées, soutenez leur corps et gardez-les hors de l’eau le moins longtemps possible. Si l’événement exige une remise à l’eau vivants, voyez le vivier comme la pièce d’équipement la plus importante : gardez l’eau fraîche et oxygénée et évitez la surpopulation. Des poissons en santé retournent au lac et rendent les événements futurs possibles.'
        ]],
        ['Soyez un bon compétiteur', [
          'Respectez les autres bateaux, donnez-leur de l’espace et suivez les règles de priorité. Partagez de l’information si les règles le permettent, félicitez les gagnants et aidez à nettoyer la zone de mise à l’eau. Les gens se souviennent de votre comportement longtemps après avoir oublié les résultats.'
        ]]
      ]
    }
  }
];
