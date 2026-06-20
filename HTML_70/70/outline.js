
// ================================ This code defines the outline of topics and subtopics for the guide  =======================================

//  topic (EN_Text, FR_Text)
//  subTopic (mapX, mapY, cardPhoto, href, EN_Text, FR_Text)
//  urTopic( EN_outlineText, EN_topicPreamble, FR_outlineText, FR_topicPreamble )
//  endUrTopic()


// An "ur" topic is a folder of topics with subtopics.  It cannot have subtopics of its owwn.

// NOTE: if the href of a subtopic begins with a star as in *welcome, 
//       it indicates that the html files are available only in English.
//       So .../EN/welcome is available, but .../FR/welcome is not.


// NOTE: If a subtopic is not associated with a place on the map, use 0's for coordinates.

// NOTE:  If a topic href is left as "", the system will automatically generate a dummy page as a placeholder.
//        This allows the outline to be put in place before all the pages are available.

// NOTE: If no carPhoto is left as "", a dummy card will be created showing the topic title text

// NOTE: File names must not be numbers. (Otherwise they are interpreted as a topic index)


topic( "Quick Take", "FR Quick Take");
  subTopic(   0,     0, "QImportance", "quickImportance", "Why Chartres Matters", "FR: Why Chartres Matters", "Why Chartres");
  subTopic(   0,     0, "QHistory"   , "quickHistory",   "Quick History", "FR: Quick History");
  subTopic(   0,     0, "QTour",       "quickTour",      "Quick Tour",    "FR: Quick Tour");




topic("Overview", "Aperçu");
  subTopic(    0,     0,  "welcome",    "welcome",    "Welcome",          "FR Welcome");
  subTopic(    0,     0,  "practical",  "*practical",  "Practical Information", "FR Practical Information");
  subTopic(    0,     0,  "floor.png",  "*orientation",  "Floor Plan", "NEEDED");
  //subTopic(    0,     0,  "settingsCard",  "*settings",  "Settings", "FR Settings");
                            // Card Source: <a href="https://www.freepik.com/free-vector/hands-control-dashboard-panel-flat-vector-illustration-operator-pushing-buttons-adjusting-volume-setting-indicator-dials-occupation-concept-banner-website-design-landing-web-page_26877032.htm#fromView=keyword&page=1&position=2&uuid=0faa3d17-b575-432d-bfa9-795c93b1f821&query=Control+panel">Image by pch.vector on Freepik</a>




topic("History", "Histoire");
  subTopic(    0,     0,  "histIntro",   "*historyIntro", "Introduction to History and Legends", "FR Introduction",    "Intro to History");
  subTopic(    0,     0,  "stephenStone", "martyrdom", "Legends of Martyrdom", "FR Legends of Martyrdom" );
  subTopic(    0,     0,  "series",       "*buildings",  "A Series of Buildings", "FR series of buildings");
  subTopic(    0,     0,  "charlesBald",  "*camisa",  "Charles the Bald and the Sacred Relic of the Sancta Camisa", 
                                              "Charles le Chauve et la relique sacrée",               "Charles and Secred Relic");
  subTopic(    0,     0,  "romanesque",   "*romanesque",  "The Romanesque Cathedral", 
                                               "l'incendie de 1020; Mgr Fulbert ");
  subTopic(    0,     0,  "westElevation",  "*buildWestFacade", "The Western Towers and Façade", "FR The Western Towers and Façade",    "West Façade");

  subTopic(    0,     0,  "buildingGothic",  "*buildingGothic", "Reconstruction: Building the Gothic Cathedral", 
                                                 "FR Building the Gothic Cathedral",                               "Reconstruction");
  subTopic(    0,     0,  "glassMakeCard",  "*incorporatingStainedGlass",  "Stained Glass",  "Vitraux");

  subTopic(    0,     0,  "1260Card",       "*consecration",  "Completion and Consecration of 1260", 
                                                              "Consécration de 1260",    "Completion and Consecration");

  subTopic(    0,     0,  "1417Card.png",  "*featuresTo1417",  "Features Added through 1417", "Aménagements jusqu'en 1417");
  subTopic(    0,     0,  "enclosureCard",  "*16thCentury",  "Additions in the 16<sup>th</sup> Century", 
                                                             "L'Incendie de la tour nord de 1507 et sa reconstruction");
  subTopic(    0,     0,  "coronationHenryIVCard",  "*henryIVCoronation",  "Coronation of Henry IV", "Couronnement d'Henri IV");
  subTopic(    0,     0,  "bastilleCard",     "18thCentury",  "Change and Revolution in the 18<sup>th</sup> century", "La Révolution française ",
                                                              "Change and Revolution" );
  subTopic(    0,     0,  "fire1836card",     "*1836Fire",  "The Fire of 1836", "L'incendie du toit de 1836");
  subTopic(    0,     0,  "worldWarsCard.jpg","*worldWars",  "Protecting Stained Glass in the World Wars", 
                                                             "Protection du verre pendant la Première Guerre mondiale ",  "Wars");
  subTopic(    0,     0,  "griffithCard.png",  "*griffith",  "A Bombing Cancelled, A City Liberated", 
                                                             "Un bomardement annulé et une ville libérée ", "Griffith");
  subTopic(    0,     0,  "restoreCard",       "*restore",   "21<sup>st</sup>-Century Restoration", "Les restaurations au 21ème siècle ");
  subTopic(    0,     0,  "timelineCard",      "*timeline",  "Timeline", "FR Timeline");


topic("Medieval Christianity", "Christianisme médiéval");
  subTopic(    0,     0,  "charlemagneCard", "*medieval_christianity_intro",  "Overview of Medieval Christianity",   "NEEDED", "Medieval Christianity");
  subTopic(    0,     0,  "mary",            "*mary",                         "The Veneration of St. Mary",          "La Vénération de la Sainte Marie");




  topic("Top Historic Attractions", "Principales attractions historiques");
    subTopic(    0,     0,  "gothicCard",    "*gothic",            "Gothic Architecture", "NEEDED");
    subTopic(    0,     0,  "portalsCard",   "*portals",        "Façades and Portals",  "NEEDED");
    subTopic(    0,     0,  "stainedGlass",  "*stained_glass",  "Stained-Glass Windows", "Vitraux");
    subTopic(    0,     0,  "camisaCard",  "*camisa_TA",  "Relic of the Virgin’s Garment / Martyrs Chapel", 
                                      "Chapelle des Martyrs et voile de la Vierge Marie ", "Martyrs Chapel with Relic");
    subTopic(    0,     0,  "labyrinthCard",  "*labyrinthTA",  "Labyrinth", "Labyrinthe");
    subTopic(    0,     0,  "choirCard",  "*choir",  "The Choir with the High Altar, Ambulatory, and Chapels", 
                                                     "Choeur, autel et clôture", "Choir");
    subTopic(    0,     0,  "cryptCard2",  "*crypt_TA",  "The Crypt", "Crypte");
    subTopic(    0,     0,  "pillarCard",  "*duPilier_TA",  "Notre-Dame du Pilier", "FR NEEDED");
    subTopic(    0,     0,  "bellTowerNCard",  "*bellTowerN_TA",  "The New Bell Tower", "Clocher Neuf ");

  topic("Top Modern Attractions", "Principales attractions modernes");
    subTopic(    0,     0,  "lightShowCard",  "*lightShowInternal",  "Light Show", "Spectacle son-et-lumière");
    subTopic(    0,     0,  "petitChartrain",  "*petitChartrain",  "Tram Ride", "Le train");







  topic("Tour Guide for Exterior", "l'Extérieur");
    subTopic( 1283, 1582,  "southFacade",    "*southPortals",         "South Porch and Portals", "La Façade sud");
    subTopic( 1416, 1385,  "SP_R",           "*southPortals_R",       "South Portals, Right Door", "le portail sud, la baie de droite");
    subTopic( 1276, 1385,  "SP_C",           "*southPortals_C",       "South Portals, Center Door", "le portail sud, la baie centrale ");
    subTopic( 1122, 1385,  "SP_L",           "*southPortals_L",       "South Portals, Left Door", "le portail sud, la baie de gauche");
    subTopic(  155,  842,  "RPCard",         "*west_front",           "West Façade and Royal Portals", "Façade ouest: l'entrée principale");
    subTopic(  292,  905,  "RP_R",           "*royalPortalsRight",    "Royal Portals, Right Door",  "Portail Royal, la baie de droite");
    subTopic(  292,  829,  "RP_C",           "*royalPortalsCenter",   "Royal Portals, Center Door", "Portail Royal, la baie centrale ");
    subTopic(  292,  755,  "RP_L",           "*royalPortalsLeft",     "Royal Portals, Left Door",   "Portail Royal, la baie de gauche");
    subTopic(  207,  238,  "bellTowerNCard", "*bellTowerN",           "The Towers", "Les tours");
    subTopic(  399,  244,  "gothicCard" ,    "*flyingButtress",       "Flying Buttresses", "Les arcs-boutants");
    subTopic(  583,  397,  "clockTowerCard", "*clockPavilion",        "Clock Pavilion",    "Le Pavillon de l'Horloge");
    subTopic( 1274,  107,  "northPortals",   "*northPortals",         "North Porch and Portals", "Le porche nord");
    subTopic( 1119,  218,  "NP_R",           "*northPortals_R",       "North Portals, Right Door",  "Le portail nord, la baie de droite ");
    subTopic( 1270,  211,  "NP_C",           "*northPortals_C",       "North Portals, Center Door", "Le portail nord, la baie centrale");
    subTopic( 1422,  218,  "NP_L",           "*northPortals_L",       "North Portals, Left Door",   "Le portail nord, la baie de gauche ");
    subTopic( 1907,  181,  "piatAndApseCard", "*eastEnd",             "East End, or Apse", "Le côté est");




  topic("Tour Guide for Interior", "l'intérieur");
   // subTopic(  388,   903,  "enter",          "*enter",          "Entering the Cathedral",   "entrée ");
    subTopic(  500,   818,  "grandviewCard",  "*grand",            "Grand View, Nave and West Windows", 
                                                                      "le grand choeur de l'église, nef, labyrinthe", "Grand View");
    subTopic(  674,   648,  "lubinCard",      "*narrativeWinTour", "Narative Windows of North Aisle", "FR: Narative Windows");
    subTopic(  692,   818,  "labyrinthCard",  "*labyrinth",        "The Labyrinth", "FR: The Labyrinth");
    subTopic(  946,   886,  "organCard",      "*pulpitOrgan",      "The Pulpit and Organ", "French for  Pulpit, etc");
    subTopic(  948,  1001,  "vendomeCard",    "*vendome",          "The Flamboyant Vendôme Chapel", "FR: Vendôm Chapel");
    subTopic( 1033,  1011,      "w38Card",        "*w38",          "Miracles Window", "FR: Miracles Window");
    subTopic( 1327,   790,  "choirCard",      "*choirTour",        "Choir, High Altar and Crossing", 
                                                                   "La clôture, le choeur et l'autel principal");
    subTopic( 1227,   847,  "transeptCard", "*transeptCommon",    "The Transepts", "FR: The Transepts");

    subTopic( 1274,  1056,  "southTransCard", "*southTransept",    "South Transept", "Bras sud du transept");

    subTopic( 1374,   987,  "enclosureCard",  "*choirEnclosure",   "Choir Enclosure", "French for choir enclosure");
    subTopic( 1495,  1093,  "mary",           "*southChoirAisle",   "Windows of the South Choir Aisle", "FR: Windows of the South Choir Aisle",
                                                                         "South Choir Aisle Windows");
    subTopic( 1701,  1043,  "ambulatoryCard", "*ambulatoryChapels","Ambulatory Chapels", "Ambulatory Chapels");

    subTopic( 1818,  1078,  "crdSMartin",      "*chapAllSaints",   "All Saints Chapel", "FR All Saints Chapel");
    subTopic( 1935,   999,  "crdRemiClovis",   "*chapConfess",     "Confessors Chapel", "FR Confessors Chapel");
    subTopic( 1972,   912,  "crdPiat",         "*chapPiat",        "Saint Piat Chapel & Treasury", "FR Saint Piat Chapel");
    subTopic( 2020,   816,  "crdApostles",     "*chapApostles",    "Apostles Chapel", "FR Apostles Chapel");

    subTopic( 1999,   718,  "crdCharlemagne",  "*chapCharlemagne", "Charlemagne Chapel", "FR Charlemagne Chapel");

    subTopic( 1942,   633,  "camisa3Card",    "*martyrsChapel",    "Martyrs Chapel and the Veil", "Chapelle des Martyrs et le Voile");

    subTopic( 1820,   558,  "crdVincent",     "*chapThomasJulien", "Chapel of Thomas & Julien", "FR Thomas / Julien");
    subTopic( 1519,   541,  "pillarCard",     "*duPilier",         "Our Lady of the Pillar", "La Vierge au Pilier ");
    subTopic( 1278,   578,  "northTransCard", "*northTransept",    "North Transept", "Bras nord du transept ");
    subTopic(  0,       0,  "cryptCard",      "*crypt",            "The Crypt", "Crypte");







/*
topic("Cool Facts and Stories", "On l'a dit: petites histoires de la cathédrale ");
  subTopic(    0,     0,  "blkMadonnaCard", "*blackMadonnas", "Black Madonnas", "NEEDED: Black Madonnas");
  subTopic(    0,     0,  "choirboy",   "*macabre", "Macabre Stories", "Le petit choriste qui s'est perdu la tête ");
  subTopic(    0,     0,  "reasonCard",   "tempReason",  "Chartres Cathedral as a Temple of Reason", 'Notre-Dame de Chartres rebaptisé “Temple de la Raison”');
  subTopic(    0,     0,  "",   "site",  "The Physical Site of Chartres Cathedral", "L&#39;emplacement de Notre-Dame de Chartres");
  subTopic(    0,     0,  "",   "time2build",  "How Long Did It Take to Build Chartres Cathedral?", "Combien de temps a-t-il fallu pour construire la cathédrale de Chartres ?");
  
topic("Glass Details", "Détails du verre");
  subTopic(    0,     0, "baysCard", "glassIndex", "Glass bays access center", "Détails du verre" );
*/







topic("Resources", "Faits utiles" );
 // subTopic(    0,     0,  "restrooms",   "*restrooms",  "Restrooms", "Itinéraire vers les toilettes ");
 // subTopic(    0,     0,  "",   "",  "Map of Immediate Vicinity (shops & restaurants)", "Plan des environs immédiats avec restaurants et boutiques");
 // subTopic(    0,     0,  "",   "",  "Crypt Floor Plan", "Plan de la crypte");

  subTopic(    0,     0,  "statistics",   "*statistics",  "Specifications and Statistics", "Spécifications et statistiques", "Statistics");
  subTopic(    0,     0,  "glossary",   "*glossary",  "Glossary", "Glossaire");

  subTopic(    0,     0,  "biblioCard",   "*bibliography",  "Bibliography", "Bibliography");

  subTopic(    0,     0,  "searchCard",    "*search",    "Search",   "FR Search");
  subTopic(    0,     0,  "slideShowCard", "*slideShowPre", "Slide Show", "FR: Slide Show");
  subTopic(    0,     0,  "playlist",      "*musicAttributions", "Music Playlist", "FR: Mussic Playlist");
  subTopic(    0,     0,  "developerCard", "*1DEVELOPER", "Developers' Page", "FR for developers page");



topic("About us", "French for 'About us'");
  subTopic(    0,     0,  "us",  "*aboutUs", "Who we are",  "French for 'Our Mission'");
  subTopic(    0,     0,  "restoreCard",     "*mission",    "Our mission",  "French for 'Our Mission'");
  subTopic(    0,     0,  "contactCard",     "*contact",        "Contact",      "French for 'Contact'");
  subTopic(    0,     0,  "yourGuides",      "*yourGuides",     "Your Guides", "French 'for meet your guides'");
  subTopic(    0,     0,  "merci",           "*thanks",  "Thanks and Acknowledgments", "FR:  Merci")
  subTopic(    0,     0,  "widowsMite",      "*donate",  "Donate",       "French for 'Donate'");


//_______________________________________ keep at bottom of file _____________________________

logResourceFileLoaded( "outline" );
log("OUTLINE LOADED");

//_____________________________________________________________________________

