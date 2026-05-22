export interface Review {
  slug: string
  title: string
  provider: string
  instructor: string
  category: string
  rating: number
  price: string
  shortDescription: string
  fullReview: string
  pros: string[]
  cons: string[]
  verdict: string
  affiliateUrl: string
  imageEmoji: string
  publishedDate: string
  featured: boolean
}

export const reviews: Review[] = [
  {
    slug: 'online-succes-academy',
    title: 'Online Succes Academy',
    provider: 'PayPro',
    instructor: 'Martijn van der Berg',
    category: 'Digitaal Ondernemen',
    rating: 4.5,
    price: '€497',
    shortDescription:
      'Een uitgebreide cursus die je stap voor stap leert hoe je een winstgevend online bedrijf opbouwt — van idee tot eerste betalende klant.',
    fullReview: `De Online Succes Academy van Martijn van der Berg is een van de meest complete cursussen op het gebied van digitaal ondernemen die ik tot nu toe heb gevolgd. Martijn begint bij de basis: het vinden van een winstgevend niche-idee, het valideren van je concept en het opzetten van een eenvoudige maar effectieve online aanwezigheid. Wat me direct opviel, is dat de cursus niet zweverig is. Elk module eindigt met concrete actiepunten die je dezelfde dag nog kunt uitvoeren.

De cursus bestaat uit negen modules met in totaal meer dan 60 videolessen. De kwaliteit van de opnames is uitstekend: schermopnames zijn scherp, het geluid is helder en Martijn legt alles uit in begrijpelijk Nederlands zonder onnodig vakjargon. Bijzonder waardevol vind ik de over-the-shoulder sessies waarbij hij live een nieuw product opzet en de bijbehorende verkooppagina inricht. Je ziet precies wat hij doet en waarom.

Naast de videolessen krijg je toegang tot een actieve besloten community op Facebook. Hier delen studenten hun voortgang, stellen ze vragen en helpen ze elkaar. Martijn is zelf ook regelmatig actief in de groep en beantwoordt persoonlijk vragen. Dat niveau van betrokkenheid is bij een cursus in deze prijsklasse zeker niet vanzelfsprekend. Er zijn ook maandelijkse live Q&A-sessies via Zoom, wat extra waarde toevoegt.

Mijn enige kritiekpunt is dat het hoofdstuk over betaald adverteren wat mager is. Voor wie verder wil met Facebook Ads of Google Ads zal aanvullend materiaal nodig zijn. Maar voor de doelgroep — mensen die helemaal nieuw zijn met online ondernemen — is de cursus uitstekend en biedt hij ruimschoots waar voor je geld.`,
    pros: [
      'Zeer praktisch met directe actiepunten na elke module',
      'Over-the-shoulder sessies laten precies zien hoe alles werkt',
      'Actieve community met persoonlijke betrokkenheid van de docent',
      'Maandelijkse live Q&A-sessies inbegrepen',
      'Levenslange toegang inclusief toekomstige updates',
    ],
    cons: [
      'Het hoofdstuk over betaald adverteren is relatief beperkt',
      'Prijs van €497 is een drempel voor absolute beginners met klein budget',
    ],
    verdict:
      'De Online Succes Academy is een uitstekende investering voor iedereen die serieus een online bedrijf wil starten en bereid is de stappen consequent te volgen.',
    affiliateUrl: '#affiliate-online-succes-academy',
    imageEmoji: '🚀',
    publishedDate: '2024-03-15',
    featured: true,
  },
  {
    slug: 'de-copywriting-formule',
    title: 'De Copywriting Formule',
    provider: 'PlugAndPay',
    instructor: 'Lisa Hoekstra',
    category: 'Copywriting & Content',
    rating: 4.8,
    price: '€297',
    shortDescription:
      'Leer overtuigende teksten schrijven die lezers omzetten in klanten — van website tot e-mailcampagnes en social media content.',
    fullReview: `De Copywriting Formule van Lisa Hoekstra is een van de beste cursussen die ik heb gevolgd op het gebied van schrijven voor het web. Lisa combineert jarenlange praktijkervaring als freelance copywriter met een helder didactisch talent. Ze legt niet alleen uit wat goede copy is, maar ook waarom bepaalde formuleringen werken op psychologisch niveau. Dat maakt het verschil tussen een cursus die je feiten bijbrengt en een cursus die je manier van denken fundamenteel verandert.

De cursus is opgebouwd rond bewezen frameworks zoals AIDA, PAS en de Before-After-Bridge structuur. Lisa geeft bij elk framework meerdere uitgewerkte voorbeelden uit de Nederlandse markt, wat ik enorm waardevol vind. Te veel copywriting-cursussen leunen op Engelstalige voorbeelden die cultureel niet altijd aansluiten bij het Nederlandse publiek. Hier zijn alle voorbeelden direct toepasbaar.

Bijzonder sterk is het module over e-mailcopywriting. Lisa bespreekt onderwerpsregels, e-mailstructuren en segmentatie op een manier die je direct kunt implementeren in tools als Mailchimp of ActiveCampaign. Ze deelt ook concrete cijfers uit haar eigen campagnes, zoals open rates en klikpercentages, wat de theorie mooi ondersteunt met echte data.

De cursus bevat ook een omvangrijke oefenbundel met meer dan 30 schrijfopdrachten. Als je deze serieus maakt, verlaat je de cursus met een portfolio aan geoefende vaardigheden. Er is feedback mogelijk via de community, al is de responstijd van medestudenten wisselend. Al met al is €297 voor deze kwaliteit en hoeveelheid materiaal een uitstekende prijs-kwaliteitverhouding.`,
    pros: [
      'Alle voorbeelden zijn afgestemd op de Nederlandse markt',
      'Diepgaand psychologisch inzicht in waarom copy werkt',
      'Meer dan 30 praktische schrijfopdrachten',
      'Uitstekend module over e-mailcopywriting met echte data',
      'Zeer scherpe prijs voor de hoeveelheid en kwaliteit van het materiaal',
    ],
    cons: [
      'Feedback op oefeningen is afhankelijk van medestudenten en kan traag zijn',
      'Geavanceerde SEO-copywriting wordt niet diepgaand behandeld',
    ],
    verdict:
      'De Copywriting Formule is de meest complete en praktisch toepasbare copywriting-cursus in het Nederlands die momenteel beschikbaar is — een absolute aanrader voor ondernemers en marketeers.',
    affiliateUrl: '#affiliate-de-copywriting-formule',
    imageEmoji: '✍️',
    publishedDate: '2024-02-20',
    featured: true,
  },
  {
    slug: 'social-media-masterclass',
    title: 'Social Media Masterclass',
    provider: 'PayPro',
    instructor: 'Daan Vermeer',
    category: 'Social Media Marketing',
    rating: 4.2,
    price: '€197',
    shortDescription:
      'Ontdek hoe je Instagram, LinkedIn en TikTok effectief inzet om je merk te laten groeien en organisch meer volgers en klanten te bereiken.',
    fullReview: `De Social Media Masterclass van Daan Vermeer richt zich op de drie platforms die voor Nederlandse ondernemers momenteel het meest relevant zijn: Instagram, LinkedIn en TikTok. Daan heeft zelf een trackrecord van meerdere accounts met tienduizenden volgers opgebouwd, wat zijn tips geloofwaardig maakt. De cursus is up-to-date en behandelt de algoritmes zoals die nu werken — een pluspunt gezien hoe snel social media verandert.

Het Instagram-gedeelte is het sterkste onderdeel van de cursus. Daan gaat diep in op Reels-strategie, hashtag-onderzoek, het optimaliseren van je bio en het bouwen van een consistente feed-esthetiek. Hij laat zien hoe hij zelf content plant in Later en hoe hij per post analyseert wat wel en niet werkt. Dat analytische element mist in veel andere social media cursussen.

Het LinkedIn-gedeelte is degelijk maar minder uitgebreid. Daan bespreekt de basis van een sterk profiel, het schrijven van goede posts en het benutten van LinkedIn's algoritme voor organisch bereik. Voor wie LinkedIn als primair platform wil inzetten, zal aanvullend materiaal nodig zijn. Het TikTok-gedeelte is het meest oppervlakkig van de drie en behandelt voornamelijk de basis van contentcreatie.

Wat ik minder vond is dat betaald adverteren volledig buiten scope is gelaten. Voor de prijs van €197 is dat begrijpelijk, maar het betekent wel dat de cursus zich beperkt tot organische groei. Wie ook aan de slag wil met betaalde campagnes zal elders aanvullende kennis moeten opdoen. Al met al een goede instap-cursus voor ondernemers die serieuzer met social media aan de slag willen.`,
    pros: [
      'Praktische diepgang op Instagram-strategie en Reels',
      'Up-to-date kennis van actuele algoritmes',
      'Analytische aanpak met aandacht voor data en metrics',
      'Toegankelijke prijs van €197',
    ],
    cons: [
      'LinkedIn en TikTok-modules zijn minder uitgebreid dan Instagram',
      'Betaald adverteren wordt volledig niet behandeld',
      'Community is minder actief dan bij vergelijkbare cursussen',
    ],
    verdict:
      'Een solide cursus voor ondernemers die organisch wil groeien op social media, met name op Instagram — wie LinkedIn of TikTok als hoofdplatform heeft, mist diepgang.',
    affiliateUrl: '#affiliate-social-media-masterclass',
    imageEmoji: '📱',
    publishedDate: '2024-04-10',
    featured: false,
  },
  {
    slug: 'beleggen-voor-beginners',
    title: 'Beleggen voor Beginners',
    provider: 'PlugAndPay',
    instructor: 'Sophie Janssen',
    category: 'Beleggen & Investeren',
    rating: 4.6,
    price: '€397',
    shortDescription:
      'Een heldere en eerlijke cursus die je van nul begeleidt naar een solide beleggingsstrategie met indexfondsen en ETF\'s — specifiek gericht op de Nederlandse situatie.',
    fullReview: `Beleggen voor Beginners van Sophie Janssen onderscheidt zich van de hype-gedreven beleggingscursussen die de markt overspoelen door een nuchtere, evidence-based aanpak. Sophie is financieel adviseur en hanteert geen sensationele beloftes. Ze legt uit waarom de meeste actieve beleggers slechter presteren dan de index en waarom een passieve strategie met ETF's voor de meeste mensen de verstandigste keuze is. Dat eerlijkheid siert haar.

De cursus begint met de financiële psychologie: waarom mensen slechte beleggingsbeslissingen nemen en hoe je dat kunt vermijden. Daarna volgt een grondige behandeling van de Nederlandse fiscale situatie, inclusief box 3-belasting en het heffingsvrij vermogen. Dit is bijzonder waardevol en iets wat je in Engelstalige cursussen uiteraard mist. Sophie werkt nauw samen met een belastingspecialist die specifiek de fiscale paragraaf heeft bijgedragen.

Het hart van de cursus is een stap-voor-stap handleiding voor het opzetten van een beleggingsrekening bij DEGIRO of ABN AMRO, het kiezen van geschikte wereldwijde ETF's en het automatiseren van maandelijkse inleg. Sophie bespreekt ook de psychologische uitdagingen tijdens marktdalingen en hoe je een lange-termijn perspectief behoudt. Dat pragmatische element maakt de cursus bijzonder geschikt voor mensen die snel in actie willen komen.

De enige beperking is dat cryptovaluta en andere alternatieve beleggingen volledig buiten beschouwing blijven. Voor wie daar interesse in heeft, biedt de cursus geen antwoorden. Maar voor wie een solide, bewezen strategie voor vermogensopbouw op lange termijn wil, is dit uitstekend materiaal voor een eerlijke prijs.`,
    pros: [
      'Eerlijke, evidence-based aanpak zonder hype of snelle-rijkdom-beloften',
      'Uitgebreide behandeling van de Nederlandse fiscale situatie (box 3)',
      'Concreet stappenplan voor DEGIRO en ETF-selectie',
      'Aandacht voor beleggingspsychologie en lange-termijn discipline',
      'Bijdrage van een belastingspecialist voor het fiscale deel',
    ],
    cons: [
      'Cryptovaluta en alternatieve beleggingen worden volledig weggelaten',
      'Weinig aandacht voor meer geavanceerde strategieën zoals dividendbeleggen',
    ],
    verdict:
      'De eerlijkste en meest praktisch toepasbare beleggingscursus in het Nederlands voor beginners die serieus vermogen willen opbouwen met een bewezen strategie.',
    affiliateUrl: '#affiliate-beleggen-voor-beginners',
    imageEmoji: '📈',
    publishedDate: '2024-01-08',
    featured: true,
  },
  {
    slug: 'slank-en-gezond-programma',
    title: 'Slank & Gezond Programma',
    provider: 'PayPro',
    instructor: 'Emma de Vries',
    category: 'Gezondheid & Afvallen',
    rating: 4.3,
    price: '€147',
    shortDescription:
      'Een duurzaam afslankprogramma gebaseerd op voedingswetenschap en gedragsverandering — geen crashdieet maar een leefstijl die je volhoudt.',
    fullReview: `Het Slank & Gezond Programma van Emma de Vries positioneert zich uitdrukkelijk als antidieet. Emma is gecertificeerd voedingscoach en legt in de introductie-module helder uit waarom crashdiëten op lange termijn niet werken en wat de wetenschap zegt over duurzame gewichtsreductie. Dat wetenschappelijk fundament, uitgelegd in begrijpelijke taal, geeft de cursus direct geloofwaardigheid.

De cursus bestaat uit tien weken met een duidelijke weekstructuur: elke week introduceert een nieuw voedingsprincipe of gedragsverandering. Week één begint met portiegrootte-bewustzijn en maaltijdplanning zonder rigide te zijn. Week twee voegt mindful eten toe. Emma stapelt principes op een manier die aanvoelt als opbouwen, niet als beperken. Dat is een slimme didactische keuze.

Het receptenboek dat bij de cursus zit (meer dan 60 recepten) is van hoge kwaliteit. Alle recepten zijn realistisch te bereiden voor een drukke Nederlander en gebruiken ingrediënten die gewoon bij de Albert Heijn verkrijgbaar zijn. Emma's weekmenu-planners zijn praktisch en nemen een hoop denkwerk weg. De begeleidende workout-video's zijn bonusgemateriaal van acceptabele kwaliteit, al zijn ze zeker niet het sterkste onderdeel.

Wat ik minder vond is dat de module over omgaan met sociale druk (verjaardagen, uiteten) vrij oppervlakkig blijft. Voor mensen met een actief sociaal leven is dat juist een van de grootste uitdagingen bij een leefstijlverandering. De prijs van €147 is echter voor dit pakket bijzonder redelijk.`,
    pros: [
      'Wetenschappelijk onderbouwde aanpak zonder crashdieet-beloften',
      'Realistische weekstructuur die opbouwt in plaats van beperkt',
      'Meer dan 60 recepten met Nederlandse supermarktingrediënten',
      'Bijzonder toegankelijke prijs van €147',
    ],
    cons: [
      'Module over omgaan met sociale situaties is te oppervlakkig',
      'Workout-video\'s zijn bonusmateriaal van wisselende kwaliteit',
      'Weinig aandacht voor specifieke doelgroepen zoals mensen met drukke reisschema\'s',
    ],
    verdict:
      'Een eerlijk en wetenschappelijk verantwoord afslankprogramma voor wie klaar is met jojoën en een duurzame leefstijl wil opbouwen — voor €147 bijzonder waar voor je geld.',
    affiliateUrl: '#affiliate-slank-en-gezond-programma',
    imageEmoji: '🥗',
    publishedDate: '2024-05-02',
    featured: false,
  },
  {
    slug: 'mindset-reset-cursus',
    title: 'Mindset Reset Cursus',
    provider: 'PlugAndPay',
    instructor: 'Thomas Bakker',
    category: 'Persoonlijke Ontwikkeling',
    rating: 4.4,
    price: '€247',
    shortDescription:
      'Doorbreek beperkende overtuigingen en ontwikkel een groeimindset die je helpt zakelijk en persoonlijk obstakels te overwinnen.',
    fullReview: `De Mindset Reset Cursus van Thomas Bakker is een van de serieuzer genomen persoonlijke ontwikkelingscursussen in de Nederlandse markt. Thomas is NLP-practitioner en heeft jarenlange ervaring als executieve coach. Dat achtergrond is voelbaar: de cursus is niet oppervlakkig positief denken, maar gaat dieper in op cognitieve patronen, overtuigingen en de neurobiologie van gewoontevorming. Hij citeert wetenschappelijke bronnen en maakt duidelijk wat bewezen werkt en wat niet.

De cursus begint met een grondige zelfevaluatie: je brengt je huidige overtuigingen in kaart via gerichte oefeningen. Thomas introduceert vervolgens het concept van beperkende overtuigingen en geeft concrete technieken om die te herformuleren. De NLP-ankertechnieken die hij bespreekt zijn goed uitgelegd en praktisch toepasbaar. Voor mensen zonder voorkennis van NLP is de leercurve acceptabel.

Bijzonder sterk vind ik het gedeelte over gewoontevorming. Thomas bouwt voort op de wetenschap van James Clear (Atomic Habits) maar voegt er zijn eigen coachingservaring aan toe. De 21-dagen implementatiegids die bij de cursus hoort, is een uitstekend hulpmiddel om de geleerde concepten daadwerkelijk in je dagelijks leven te integreren. Zonder zo'n structuur blijft persoonlijke ontwikkeling te vaak bij theorie steken.

Mijn kanttekening is dat de cursus voor mensen in een diepe persoonlijke crisis niet voldoende is als standalone oplossing. Thomas benadrukt dit zelf ook en raadt aan bij ernstige problematiek professionele begeleiding te zoeken. Voor de brede doelgroep van ondernemers en professionals die vastlopen op hun eigen patronen, is dit echter uitstekend materiaal.`,
    pros: [
      'Wetenschappelijk onderbouwde aanpak op basis van NLP en cognitieve psychologie',
      'Concrete technieken om beperkende overtuigingen te herformuleren',
      'Praktische 21-dagen implementatiegids voor gewoontevorming',
      'Docent met aantoonbare coachingservaring en geloofwaardige achtergrond',
    ],
    cons: [
      'Niet geschikt als vervanging voor professionele begeleiding bij ernstige problematiek',
      'Sommige NLP-oefeningen vereisen een partner, wat niet iedereen heeft',
    ],
    verdict:
      'Een gedegen en praktisch toepasbare mindset-cursus voor ondernemers en professionals die vastgelopen patronen willen doorbreken — meer diepgang dan het gemiddelde aanbod in dit segment.',
    affiliateUrl: '#affiliate-mindset-reset-cursus',
    imageEmoji: '🧠',
    publishedDate: '2024-03-28',
    featured: false,
  },
  {
    slug: 'fotografie-fundamenten',
    title: 'Fotografie Fundamenten',
    provider: 'PayPro',
    instructor: 'Nora van Leeuwen',
    category: 'Fotografie',
    rating: 4.7,
    price: '€197',
    shortDescription:
      'Beheers de technische en creatieve grondbeginselen van fotografie en leer prachtige foto\'s te maken met elke camera — van spiegelreflex tot smartphone.',
    fullReview: `Fotografie Fundamenten van Nora van Leeuwen is simpelweg de beste Nederlandstalige fotografiecursus die ik heb gevolgd. Nora is professioneel fotograaf met een bewonderenswaardige gave om technische concepten helder en toegankelijk uit te leggen. De belichtingsdriehoek (ISO, sluitertijd, diafragma) die voor veel beginners een struikelblok is, wordt door haar uitgelegd via een reeks visuele demonstraties die de materie eindelijk doen klikken.

De cursus behandelt zowel techniek als compositie, en dat evenwicht is goed getroffen. De technische modules gaan over de belichtingsdriehoek, witbalans, focusinstellingen en de keuze tussen bestandsformaten (JPEG versus RAW). De compositie-modules behandelen de regel van derden, leidende lijnen, negatieve ruimte en het gebruik van licht op verschillende tijdstippen van de dag. Nora's eigen foto's vormen prachtige illustraties.

Wat de cursus uniek maakt, is de smartphone-fotografie-module. Nora erkent dat een groot deel van haar studenten (ook) met een telefoon fotografeert en heeft een uitgebreide reeks lessen gewijd aan hoe je het maximale haalt uit een iPhone of Android-camera. Dat inclusieve perspectief maakt de cursus toegankelijk voor een breed publiek.

De post-processing module geeft een prima introductie in Lightroom en is voldoende voor beginners, maar wie verder wil met retoucheren of compositing zal aanvullende cursussen nodig hebben. De community rondom de cursus is actief: studenten delen dagelijks foto's en geven elkaar feedback, wat het leerproces sterk versnelt. Voor €197 is dit een uitstekende investering.`,
    pros: [
      'Uitzonderlijk heldere uitleg van de belichtingsdriehoek en andere technische concepten',
      'Evenwichtige mix van techniek en compositie',
      'Inclusieve smartphone-fotografie-module',
      'Actieve community met dagelijkse foto-uitwisseling en feedback',
      'Uitstekende prijs-kwaliteitverhouding voor de hoeveelheid content',
    ],
    cons: [
      'Post-processing module beperkt zich tot Lightroom-basiskennis',
      'Geen behandeling van studioverlichting of productfotografie',
    ],
    verdict:
      'De beste Nederlandstalige fotografiecursus voor beginners en gevorderd-beginners die eindelijk technische controle willen krijgen over hun camera én creatief willen groeien.',
    affiliateUrl: '#affiliate-fotografie-fundamenten',
    imageEmoji: '📷',
    publishedDate: '2024-02-05',
    featured: true,
  },
  {
    slug: 'wordpress-webdesign-pro',
    title: 'WordPress Webdesign Pro',
    provider: 'PlugAndPay',
    instructor: 'Joost Hendricks',
    category: 'Webdesign & WordPress',
    rating: 4.1,
    price: '€347',
    shortDescription:
      'Leer professionele WordPress-websites bouwen met Elementor, WooCommerce en SEO-optimalisatie — zonder kennis van programmeren vereist.',
    fullReview: `WordPress Webdesign Pro van Joost Hendricks is een uitgebreide cursus die de volledige bouw van een professionele WordPress-website behandelt. Joost is webbouwer met ruim tien jaar ervaring en zijn aanpak is praktisch: je bouwt gedurende de cursus een complete website mee, wat het leerproces concreet maakt. De cursus is opgebouwd in logische stappen: domein en hosting, WordPress-installatie, het Elementor Page Builder-systeem, WooCommerce-integratie en tot slot SEO-basis.

De Elementor-modules zijn het sterkste onderdeel. Joost laat gedetailleerd zien hoe je een visueel aantrekkelijk design opbouwt zonder een regel code te schrijven. Hij behandelt ook responsive design, zodat de website er goed uitziet op zowel desktop als mobiel. Dat is een aspect dat veel WordPress-cursussen te weinig aandacht geven. De WooCommerce-module is degelijk en bespreekt productpagina's, winkelwagen-instellingen en betaalgateways.

Waar de cursus iets achterblijft is het SEO-gedeelte. De basisprincipes worden behandeld via de Yoast SEO-plugin, maar een diepgaander begrip van technische SEO, linkbuilding of zoekwoordenonderzoek blijft achterwege. Voor wie een site bouwt die ook organisch gevonden moet worden, is aanvullend leermateriaal noodzakelijk. Ook de behandeling van sitesnelheid en Core Web Vitals is aan de oppervlakkige kant.

De cursus wordt regelmatig geüpdatet wanneer WordPress of Elementor significante veranderingen doorvoert, wat gezien de snelle ontwikkeling van het platform essentieel is. De community-sectie is redelijk actief, al is de responstijd van Joost zelf gemiddeld één tot twee werkdagen. Voor €347 is de prijs een fractie hoger dan wat vergelijkbare cursussen vragen, al is de hoeveelheid materiaal wel navenant.`,
    pros: [
      'Complete praktijkbenadering waarbij je direct een echte website bouwt',
      'Uitgebreide en begrijpelijke Elementor-modules inclusief responsive design',
      'Regelmatige updates bij wijzigingen in WordPress of Elementor',
      'WooCommerce-module goed gedekt voor basisfunctionaliteit',
    ],
    cons: [
      'SEO-gedeelte is te oppervlakkig voor wie serieus organisch wil scoren',
      'Sitesnelheid en Core Web Vitals krijgen onvoldoende aandacht',
      'Prijs is aan de hoge kant in vergelijking met vergelijkbaar aanbod',
    ],
    verdict:
      'Een degelijke alles-in-één WordPress-cursus voor ondernemers die zelf een professionele website willen bouwen, met name sterk op Elementor en WooCommerce.',
    affiliateUrl: '#affiliate-wordpress-webdesign-pro',
    imageEmoji: '🖥️',
    publishedDate: '2024-04-22',
    featured: false,
  },
  {
    slug: 'dropshipping-doorbraak',
    title: 'Dropshipping Doorbraak',
    provider: 'PayPro',
    instructor: 'Kevin Smit',
    category: 'E-commerce & Dropshipping',
    rating: 3.9,
    price: '€497',
    shortDescription:
      'Leer een winstgevende dropshipping-webshop opzetten met Shopify en AliExpress/CJ Dropshipping — inclusief productonderzoek en Facebook Ads-strategie.',
    fullReview: `Dropshipping Doorbraak van Kevin Smit is een cursus die ik met gemengde gevoelens heb afgerond. Laat ik beginnen met het positieve: de technische opzet van een Shopify-store wordt uitstekend behandeld. Kevin gaat gedetailleerd in op thema-keuze, productpagina-optimalisatie, apps voor upselling en de integratie met CJ Dropshipping als toeleverancier. Voor mensen zonder technische achtergrond is dit gedeelte bijzonder toegankelijk.

Het productonderzoek-gedeelte is degelijk. Kevin introduceert tools zoals Minea en Pipiads voor het vinden van winnende producten en legt uit hoe je trends kunt herkennen voordat ze hun piek bereiken. Zijn methode voor het analyseren van concurrerende advertenties is praktisch en direct toepasbaar.

De Facebook Ads-module is echter het punt waar de cursus tekortschiet. Kevin's aanpak is gebaseerd op tactieken die een paar jaar geleden werkten, maar niet meer aansluiten bij de huidige iOS-privacywijzigingen en het veranderde algoritme van Meta. Dit is geen kwestie van smaak maar van verouderde informatie op een snel bewegend platform. Ik zou willen dat de cursus hier meer up-to-date was, want het advertentiegedeelte bepaalt in grote mate of een dropshipping-bedrijf winstgevend wordt.

Bovendien stelt de cursus niet altijd realistische verwachtingen. De suggestie dat je "binnen 30 dagen je eerste omzet" kunt verwachten is voor de meeste beginners te optimistisch. Dropshipping is competitief en vereist aanzienlijke testbudgetten. Voor €497 verwacht ik meer eerlijkheid over de risico's en investeringen die nodig zijn.`,
    pros: [
      'Technische Shopify-setup uitstekend en toegankelijk uitgelegd',
      'Goede productonderzoeksmethodologie met actuele tools',
      'CJ Dropshipping-integratie als alternatief voor AliExpress goed behandeld',
    ],
    cons: [
      'Facebook Ads-strategieën zijn verouderd en sluiten niet aan bij het huidige algoritme',
      'Onrealistisch optimistische verwachtingen over snelheid van resultaten',
      'Hoge prijs van €497 voor materiaal dat deels achterhaald is',
    ],
    verdict:
      'Een technisch solide maar deels verouderde dropshipping-cursus: uitstekend voor de Shopify-setup, maar wie echt wil slagen heeft aanvullend up-to-date advertentiemateriaal nodig.',
    affiliateUrl: '#affiliate-dropshipping-doorbraak',
    imageEmoji: '📦',
    publishedDate: '2024-05-15',
    featured: false,
  },
  {
    slug: 'vastgoed-vermogen',
    title: 'Vastgoed Vermogen',
    provider: 'PlugAndPay',
    instructor: 'Robert Klaassen',
    category: 'Vastgoed Investeren',
    rating: 4.5,
    price: '€697',
    shortDescription:
      'Een grondig programma over investeren in Nederlands vastgoed — van financieringsstrategieën en property management tot belastingoptimalisatie voor Box 3.',
    fullReview: `Vastgoed Vermogen van Robert Klaassen is verreweg de meest uitgebreide Nederlandstalige cursus over vastgoedinvesteren die ik heb gevonden. Robert heeft zelf een portfolio van meer dan 25 huurwoningen opgebouwd en deelt zijn aanpak zonder mooipraterij. Hij begint de cursus met een eerlijk overzicht van de huidige Nederlandse vastgoedmarkt, inclusief de impact van de overdrachtsbelasting-verhogingen en de regulering van de middenhuur. Dat actualiteitsbewustzijn onderscheidt deze cursus van gedateerd materiaal.

De financieringsmodule is bijzonder sterk. Robert behandelt de verhuurhypotheek in detail: vereisten van banken, loan-to-value-ratio's, rentevergelijking en de strategie van het herfinancieren van bestaand vastgoed om nieuwe aankopen te financieren. Hij werkt samen met een onafhankelijk hypotheekadviseur die een volledige bonusmodule verzorgt over financieringsconstructies. Dat toegevoegde expertperspectief is goud waard.

De module over property management is praktisch en behandelt huurdersselectie, huurcontracten (op basis van de nieuwe Wet vaste huurcontracten), onderhoudsbeheer en de omgang met huurders bij betalingsproblemen. Robert deelt zijn eigen huurcontracten en checklist-templates, die direct bruikbaar zijn. Dat soort kant-en-klare tools scheelt beginners enorm veel tijd.

Het belastinggedeelte is up-to-date met de Box 3-wetgeving na het Kerstarrest en de overgangsregeling. Robert werkt samen met een gespecialiseerd belastingadviseur voor dit onderdeel, wat vertrouwen geeft. Gezien de prijs van €697 zal niet iedereen de stap maken, maar voor wie serieus in vastgoed wil stappen, betaalt deze investering zich terug bij de eerste aankoop.`,
    pros: [
      'Meest uitgebreide Nederlandstalige vastgoedcursus met actuele marktstatus',
      'Uitgebreide financieringsmodule inclusief verhuurhypotheken en herfinancieringsstrategieën',
      'Directe gebruik kant-en-klare contracten, checklists en templates',
      'Up-to-date Box 3-belastingbehandeling na Kerstarrest door gespecialiseerde adviseur',
      'Eerlijk over risico\'s en de huidige uitdagingen in de markt',
    ],
    cons: [
      'Hoge instapprijs van €697 is een drempel voor absolute beginners',
      'Richt zich uitsluitend op residentieel vastgoed — commercieel vastgoed blijft buiten scope',
    ],
    verdict:
      'De meest complete en eerlijke cursus over Nederlands vastgoedinvesteren — voor wie serieus een huurwoningenportfolio wil opbouwen is dit de investering die zijn eigen kosten snel terugverdient.',
    affiliateUrl: '#affiliate-vastgoed-vermogen',
    imageEmoji: '🏠',
    publishedDate: '2024-01-22',
    featured: false,
  },
]

export const getFeaturedReviews = (): Review[] =>
  reviews.filter((r) => r.featured)

export const getReviewBySlug = (slug: string): Review | undefined =>
  reviews.find((r) => r.slug === slug)

export const getCategories = (): string[] =>
  Array.from(new Set(reviews.map((r) => r.category))).sort()
