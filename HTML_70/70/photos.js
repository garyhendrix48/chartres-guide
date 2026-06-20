// ====================================================================================================================
//         THIS CODE CREATES AN INDEX OF PHOTO TAGS
//  each photo tag is linked to a photo file, a caption for the photo, and attribution.
// ====================================================================================================================
//  arguments to photo are
//  1: the tag.  A name for the photo.
//  2: Ken Burns zoom-area focus code.
//  3: the file name.  The name of the photo file.  If no type is included in the name, .jpg is added.
//  4: title of the photo
//  5: Additional comments on photo
//  6: attribution / source

// Ken Burns codes.  Place zoom focus on the area named:
// N no zooom, C center, T top, B bottom, L left, R right, TL top left, TR top right, BL bottom left BR bottom right

// arguments to photoOverlays are the names of buttons to activate the associated overlay.
// File names of overlays are the name of the base photo followed by "_" followed by a number beginning at 1.  Then .png.



//  PHOTO REUSE.  Lets a photo, perhaps with an overlay, be reused with a new title and comment
//  The call syntax is
//                      photoReuse( newTag, oldTag, titleOverride, commentOverride, overlay)
//  If an overlay is unspecified, then the reference photo is shown as it normally would be. 
//                             If it has overlays, they are all shown and so are associated buttons
//  If an overlay is specified which matches the text of one of the ref photo's overlays, 
//                      then that single overlay is showwn with the photo.  No buttons are shown.
//  If an overlay is specified but it does not match the text for any of the ref photo's overlays, 
//                      then the red photo is displayed without overlays or buttons.


// ==================================================================================================================
//                variables declared in this section are used to avoid retyping long attribution texts
//                when the same text are associated with multiple photos.
// ==================================================================================================================

// STANFORD UNIVERSITY SITE: https://ai.stanford.edu/~latombe/mountain/photo/france/france-chartres.htm


var royalPortalAttribution = "Patrick Monchicourt.  Source link: https://commons.wikimedia.org/wiki/File:Chartres_(Eure-et-Loir)_-_Cath%C3%A9drale_Notre-Dame_-_Fa%C3%A7ade_ouest_-_Portail_royal_(32928917517).jpg"

var attributionRPRight = "Ludvig14.  Source link: https://commons.wikimedia.org/w/index.php?curid=150263038";
var attributionRPLeft  = "Ludvig14.  Source link: https://commons.wikimedia.org/w/index.php?curid=150262583";
var PaintonCowen = `Copyright Painton Cowen. https://www.therosewindow.com/<br>
                    Permission granted for use in this guide.<br>
                    General permission for educational use: 
                    https://www.therosewindow.com/pilot/contact.htm <br>`;
var gary = "By Gary Hendrix.  Permission for use granted to American Friends of Chartres.";
var google =
  ` [Google and Google Earth  are trademarks of Google LLC and this guide is not endorsed by or affiliated with Google in any way. Google says, "You may use unaltered screenshots of our products for instructional or illustrative purposes in textbooks, instructional books and videos, online articles, blog posts, and other such materials. They may be lightly annotated, but don’t distort or modify them in any way, such as changing the appearance of the user interface."  From https://about.google/brand-resource-center/guidance/media/ as seen on Feb 27,2025.]
  `;

var CIV = `Photo courtesy of <i>Centre International du Vitrail</i>, Chartres, France.  Visit: https://www.centre-vitrail.org/en/<br>` ;
var craig = "Courtesy of Craig Kuehl";
var ellen = "Courtesy of Ellen M. Shortell";

var NDC =  "© NDC;  property of the Rectorate of Notre-Dame de Chartres Cathedral.  ";

function columbia( photographer, source )
{ return `Photographer: ${photographer}.<br>
         Image courtesy of the Mapping Gothic Project, Media Center for Art History.<br>
         © The Trustees of Columbia University.<br> 
         Source: ${source}` };


// ==================================================================================================================
//      Photo Declarations
// ==================================================================================================================

photo( "altar", 2000, 1544, "T", "altar", "TheHigh Altar at Chartres Cathedral | Charles-Antoine Bridan, 1773",  
       "Monumental marble sculpture of the Assumption of the Virgin by Charles-Antoine Bridan",
       "Loïc LLH.  Source: https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_de_Chartre_-_Choeur.jpg");

photo( "anneMary", 1400, 3014, "N", "anneMary", 
       "Saint Anne with the Child Mary",
       "Central lancet,  north wall of north transept, Chartres Cathedral",
        CIV + " Reference 4d0f1e56db1aae954a14837b533a6794");

photo( "architects", 826, 680, "C", "architects.jpg", 
       `Architects Designing Chartres Cathedral (Modern)  | Detail, window 38, <i>Miracles of Notre-Dame</i>`,
       "A 20<sup>th</sup>-century replacement panel reimagining the construction of Chartres Cathedral.",
       CIV + " Reference 87662bcf4280507d79de808a56631cc2");

photo( "architecture", 2866, 1946, "N", "flyingBElevations.jpg", 
       "Components of Gothic Architecture", 
       "",
       `Elevation Drawings of Chartres Cathedral by T. H. King, from <i>The Study Book of Mediæval Architecture and 
        Art</i>, London 1858. Public Domain.  Overlays by Gary Hendrix.`);
photoOverlays("Buttress Uprights",
              "Flying Buttress", 
              "Pinnacle", 
              "Pointed Arch",  
              "Lancet Window",
              "Rose Window",
              "Oculus/Rosette",
              "Roof", 
              "Truss Top Chords", 
              "Truss Bottom Chord", 
              "Rib Vault", 
              "Central Vessel (Nave/Choir)",
              "Clerestory Level", 
              "Triforium",  
              "Triforium Level", 
              "Arcade", 
              "Arcade Level", 
              "Aisle/Ambulatory",
              "Crypt", 
              "Crypt Window" );

photoReuse("architecture_BU", "architecture", "Buttress Uprights", "", "Buttress Uprights");

photoReuse( "archivolt", "portalParts", "Archivolts", "The Archivolts are highlighted.", "Archivolts");



photo( "aveMarisStellaMusic", 1024, 1548, "BL", "aveMarisStellaMusic.jpg",
       "Manuscript for Gregorian Chant <i>Ave Maris Stella Dei Mater</i>",
       `Included in a page for the Feast of the Annunciation in a breviary asssembled for use at 
        Notre-Dame Cathedral in Paris about 1300.`,
       `Bibliothèque nationale de France, MS Latin 15181, fol. 467r. Digital image via Gallica (BnF).<br>
        Source file: https://cantusdatabase.org/chant/412146?utm_source=chatgpt.com<br>
        Permission to use: https://gallica.bnf.fr/accueil/fr/html/conditions-dutilisation-de-gallica` );


photo( "axialWindow", 429, 1881, "T", "axialWindow.jpg", 
       "The Axial Window | Window 100", 
       `Clerestory Window at the east end of the church.  Top to bottom: <ref- ref="throneOfWisdom">Throne of Wisdom</ref->,
        <ref- >Visitation</ref->, <ref- >Annunciation</ref->, bakers with bread`,
       "Ludvig14.  Source: https://commons.wikimedia.org/wiki/File:Chartres_Notre-Dame_Windows100_018_2908.jpg")

photo( "bastille", 2000, 1488, "BL", "bastille",  
       "The Storming of the Bastille | Jean-Pierre Houël, watercolor, 1789",  
       "The iconic event of the French Revolution, 14 July 1789.",
       `Jean-Pierre Houël (1735-1813). This file comes from Gallica Digital Library, Bibliothèque nationale de France, 
        and is available under the digital ID btv1b103025148. Source: https://en.wikipedia.org/wiki/File:Prise_de_la_Bastille.jpg`);

photo( "becketMurder", 570, 338, "R", "becketMurder", 
       "The Murder of Thomas Becket at Canterbury Cathedral | Detail, window 18", 
       "",
       PaintonCowen + " Source: https://therosewindow.com/pilot/Chartres/w18-20.htm" );


photo( "belleVerriere", 1378, 3416, "T", "belleVerriere.jpg", 
       "The <i>Belle-Verrière</i> | Window 30a", 
       "Our Lady of the beautiful stained-glass window",
       "Eusebius (Guillaume Piolle).  Source: https://commons.wikimedia.org/wiki/File:Chartres_-_cath%C3%A9drale_-_ND_de_la_belle_verri%C3%A8re.JPG");

photo( "belleVerriere12th", 1033, 2709, "T", "belleVerriere12th.jpg", 
       "Central Panel of the Belle-Verrière | Detail, window 30a, c. 1130",
       "Circa 1130. Oldest stained glass surviving from the Romanesque cathedral.",
       "Vassil.  Public domain.  Source: https://commons.wikimedia.org/w/index.php?curid=6080958");

photo( "bellTowerN", 718, 2481, "T", "bellTowerN", 
       "The New/North Bell Tower", 
       "As rebuilt after lightning strike of 1506.",
       "Tony Hisgett.  Source: https://commons.wikimedia.org/wiki/File:Chartres_Cathedral_-_North_spire_-_01.jpg");

photo( "builders1", 713, 713, "C", "builders1_w7.jpg", 
       "Builders Carry Stones and Level the Walls of a Gothic Church | Detail, window 7, <i>The Story of Charlemagne</i>",
       `This 13<sup>th</sup>-century image referencing the construction of the church of Santiago de Compostela in Spain 
        under the direction of Charlemagne shows medieval construction methods. A wall leveling tool is used at top center, 
        a level for testing horizontal and vertical evenness is used at top right, 
        and two men use a carrier to bring a stone up a ramp at lower right.`,
       CIV + " Reference Médaillon 7-A-13 39b5bdd45bf51aaf98609304742dba9c");

photoReuse( "builders1_short", "builders1", 
       "Builders Carry Stones and Level the Walls of a Gothic Church | Detail, window 7, <i>The Story of Charlemagne</i>",
       `13<sup>th</sup>-century image.  Charlemagne supervises the construction of the church of Santiago de Compostela.`);




photo( "builders1_w38", 850, 850, "C", "builders1.jpg", 
       "Builders Carry Stones (Modern) | Detail, window 38, <i>Miracles of Notre-Dame</i>",
       "",
       CIV + " Reference f207fc6c3d5b57cc93ec9d938f4b3a5c");



photo( "builders2_w38", 793, 680, "C", "builders2.jpg", 
       "Building a Tower (Modern) | Detail, window 38, <i>Miracles of Notre-Dame</i>",
       "",
       CIV + " Reference e176d3df190f2eecbb7009fcddd67082");


// C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  C  




photo( "camisa",  907, 517,   "T",     "camisa.png",  
       "The <i>sainte châsse</i> and the <i>Sancta Camisa</i> Carried by Angels | Detail of an engraving by Nicolas de Larmessin, 1697",    
       "", 
       `Nicolas de Larmessin, Le triomphe de la sainte Vierge dans l’église de Chartres, dédié à Messieurs
        du chapitre de la cathédrale, 1697. Chartres, Archives Diocésaines.` );

photo( "camisa2", 2000, 2000, "C", "camisa2.jpg", 
       "Remnant of the <i>Sancta Camisa</i>", 
       "In the Martyr's Chapel at Chartres Cathedral.",
       "Rama.  Public domain. Source: https://commons.wikimedia.org/wiki/File:Chartres_cathedral_2850.jpg" );


photoReuse( "capital", "portalParts", "Capitals of Columns in a Portal", "The capitals are highlighted.", "Capitals");


photo( "catherineWheel", 650, 453, "L", "catherineWheel.jpg", 
       "Saint Catherine and the Torture Wheel | Detail, window 16", 
       "The wheel is broken by Catherine's prayers.",  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w16-18.htm");


photo( "censer", 1530, 1025, "TL", "censer.jpg", 
       "Angel with Censer Burning Incense for the Virgin Mary | Detail, window 30a",
       "In the <i>Belle-Verrière</i>, window 30a",
       CIV + " Reference: b504c9f2054d4019f2b224e1d7a0aba5");


photo( "charlemagneAtAix", 1576, 1485, "C", "charlemagneAtAix", 
       "Charlemagne Offers Holy Relics at the Imperial Chapel at Aachen | Detail, window 7, Story of Charlemagne",
       "",
       "Ludvig14 Source: https://commons.wikimedia.org/wiki/File:Chartres_Notre-Dame_Windows007_018_2993.jpg");


photo( "charlesTheBald", 2068, 2462, "T", "charlesTheBald.jpg", "Charles the Bald", 
       "Charles the Bald Receiving the gift of the Vivian Bible, c. 845, (BnF Lat.1)",
       `Bibliothèque nationale de France - Bible de Vivien Ms. Latin 1 folio 423r.<br>
        Permission to use: https://gallica.bnf.fr/accueil/fr/html/conditions-dutilisation-de-gallica<br>
        Also see https://commons.wikimedia.org/wiki/File:KarlII_monks.jpg` );

photo( "choir", 2000, 1333, "C", "choir", "Choir, looking toward the high altar", "",
       "Nicolas Torquet. Source: https://commons.wikimedia.org/w/index.php?curid=154736325" );

photo( "choirScreenLong", 2000, 1009, "L", "choirScreenLong", "Choir Enclosure Seen from the Southeast Ambulatory",
       "Sculptural program from the choir enclosure, with the lives of Mary and Christ.",
       "Chabe01.  Source: https://commons.wikimedia.org/w/index.php?curid=101590875");

photo( "choirScreenTall", 2000, 1608, "L", "choirScreenTall", "Choir Enclosure Seen from the Southeast Ambulatory",
       "Figures of bishops are displayed on the buttresses ",
       "Chabe01.  Source: https://commons.wikimedia.org/w/index.php?curid=101590875");

photo( "christSouthRose", 678, 678, "T", "christSouthRose.jpg", 
       "Christ Enthroned in Heaven before the Last Judgment, His Right Hand Raised in Benediction",
       "Center of the south rose of Chartres Cathedral",
       CIV + "  Reference: baf15788f272c026afab45fe6dbe9590");



photo( "claireBabet", 1181, 974, "TR", "claireBabet.jpg",
       "Claire Babet of Claire Babet Vitraux",
       "Shown with a tracing of the lead lines of an original window from Chartres Cathedral (2015)",
       craig);

photo( "clockTower", 1271, 2000, "TR", "clockTower", "Clock Tower", "North side of Chartres Cathedral",
       "Selbymay. Source: https://commons.wikimedia.org/w/index.php?curid=21308839");

photo( "clockTowerClose", 2000, 1625, "C", "clockTowerClose", "Detail, Astronomical Clock", "North side of Chartres Cathedral",
       "Selbymay. Source: https://commons.wikimedia.org/w/index.php?curid=21308840");

photo( "colorThemesNarrow", 600, 720, "N", "colorThemesNarrow.jpg", "", "", "");  // Drawn by Gary

photo( "colorThemesWide", 1200, 543, "N", "colorThemesWide.jpg", "", "", "");  // Drawn by Gary


photoReuse( "columnStatue", "portalParts", "A Column Statue Used in a Portal", "A column statue is highlighted.", "A column statue");



photo( "compass", 1880, 1662, "N", "compass.jpg", "Orientation of Chartres Cathedral", "Geographical versus liturgical orientation",
       gary);
photoOpaqueOverlays("Geographical (true) orientation", "Liturgical orientation");


photo( "coronationHenryIV", 758, 652, "C", "coronationHenryIV.jpg", "Coronation of Henry IV at Chartres, 1594", 
       "Ink and wash on paper, Bibliothèque national de France",
       "Public Domain.  Source: https://commons.wikimedia.org/wiki/File:Sacre_de_Henri_IV_(Chartres).jpg");

photo( "cScreen1", 1669, 1574, "C", "cScreen1.jpg", 
       "Chartres Cathedral Interior with Choir Screen and Labyrinth | Jean Baptiste Rigaud, c. 1750", 
       "",
       "Bildforyou7.  Source: https://commons.wikimedia.org/wiki/File:Inneres_der_Kathedrale.jpg");

photo( "cScreen2", 389, 498, "T", "cScreen2.jpg",
       "Interior of Chartres Cathedral | Nicolas de Larmessin, engraving, 1697", 
       "The Baron du Breuil kneels before the choir screen to thank the Virgin for her protection.",
       "Public Domain.  Source: https://www.cathedrale-chartres.org/en/mediasrc/le-jube-de-la-cathedrale-1-2/");

photo( "cultOfCarts", 522, 578, "BL", "cultOfCarts.jpg",  
       "Carts Pulled by People | Detail, window 38,  <i>Les Miracles de Notre-Dame</i>",
       `This panel from the Miracles of the Virgin Window (38) shows goods given to rebuild the cathedral being 
        hauled by people rather than draft animals. This illustrates an event that was reported around 1200, 
        half a century after the <i>Cult of Carts</i>, when people yoked themselves <i>en masse</i> to haul building materials.`,
       PaintonCowen + "Source: https://therosewindow.com/pilot/Chartres/w38-7.htm");


photo( "engulf", 1200, 954, "N", "engulf.jpg", 
       "Beauvais Cathedral",
       "Beauvais Cathedral shows how new churches were built around smaller ones.",
       `Chris06. Source:
        https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Pierre_de_Beauvais1.JPG`);

photoReuse( "embrasure", "portalParts", "Embrasures of a Portal", "The embrasures are highlighted.", "Embrasures");

photo( "eustace_baptized", 418, 385, "C", "eustace_baptized.jpg", 
       "Baptism of Saint Eustace | Detail, window 43", 
       "",  
       PaintonCowen + "Source= https://www.therosewindow.com/pilot/Chartres/w43-62-11.htm");

photo( "eustace_burned", 611, 347, "C", "eustace_burned.jpg", 
       "Saint Eustace and Family are Burned | Detail, window 43", 
       "",  
       PaintonCowen + "Source= https://www.therosewindow.com/pilot/Chartres/w43-62-29.htm");

photo( "eustace_converts", 418, 385, "TL", "eustace_converts.jpg", 
       "Conversion of Saint Eustace | Detail, window 43", 
       "While hunting, Eustace confronts a stag with a crucifix between its horns.",  
       PaintonCowen + "Source= https://www.therosewindow.com/pilot/Chartres/w43-62-10.htm");

photo( "eustaceMerchants", 370, 579, "L", "eustaceMerchants.jpg", 
       "Furriers and Drapers | Detail, window 43, Staint Eustace Window", 
       "Lower circle: drapers at work.  Top circle: a furrier displaying his wares.",  
       PaintonCowen + "Source= https://www.therosewindow.com/pilot/Chartres/w43-62.html");

photo( "eustance_whole", 943, 3000, "C", "eustance_whole.jpg", 
       "The Conversion and Martyrdom of Saint Eustace | Window 43",
       "Narrative stained-glass window in the north aisle.",
       CIV + " Vitrail 43-A  Referance:4587d3383e3dac28b3b99f075bed4efa");

photoOpaqueOverlays("Donors: Drapers",
       "Donors: Furriers",
       "Placidus hunts",
       "Placidus sees Cross between antlers of stag",
       "Placidus baptized as Eustace",
       "Eustace and family leave city",
       "Eustace negotiates with ship captain",
       "Eustace & family board ship",
       "Eustace & sons cast into sea.  Wife held captive.",
       "Eustace’s 1st son, taken by wolf, is rescued.",
       "Eustace’s 2nd son carried off by lion",
       "Trajan sends soldiers to find Eustace",
       "Trajan’s men find Eustace",
       "Eustace’s sons cross paths at inn",
       "Eustace’s sons recognize each other",
       "Eustace’s wife leaves the inn to find him",
       "Eustace recognizes wife",
       "Eustace recognizes sons",
       "The reunited family feasts",
       "Hadrian worships an idol",
       "Hadrian orders Eustace to worship idol",
       "Eustace and family condemned to death",
       "Wood carried to fire",
       "Torturers look on",
       "Eustace and family burned in brazen bull");



// F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  F  


photo( "fassadeCenterTympanon",  1024, 761, "C",  "fassadeCenterTympanon", 
       "Center West Tympanum, The <ref->Second Coming</ref-> of Christ", 
       "",
       "Zairon.  See: https://commons.wikimedia.org/wiki/File:Chartres_Cath%C3%A9drale_Notre-Dame_de_Chartres_Fassade_Mittelportal_Tympanon.jpg");

photo( "fbForces", 1199, 1366, "B", "fbForces.jpg",
       "Force Transfer in Gothic Architecture",
       "The red arrows show how force is transferred through columns, arches, flying buttresses and buttress upriights.",
       gary + ` Based on <i>Elevation Drawings of Chartres Cathedral</i> by T. H. King, from <i>The Study Book of Mediæval Architecture and 
          Art</i>, London 1858. Public Domain.`);

photo( "fire1836", 657, 439, "TL", "fire1836.jpg", 
       "Fire at Chartres Cathedral, 4 June 1836  |  François Alexandre Pernot (1793-1865)", 
       "Oil on canvas, 1836.",
       "Public domain. Source: https://commons.wikimedia.org/wiki/File:Incendie_de_la_Cath%C3%A9drale_Notre-Dame_de_Chartres.jpg");


photo( "floor", 2100, 1400, "N", "floor.png", "Areas within the Cathedral", "Use buttons to highlight areas.", "Public Domain.  Overlays by Gary Hendrix");
photoOverlays("Aisles", "Ambulatory", "Apse", "Choir, architectural", "Choir, liturgical", "Crossing", "Labyrinth",
               "Narthex", "Nave", "Radiating Chapels", "Towers", "Transept");


photo( "flyingButtress", 2000, 1480, "BL", "flyingButtress.jpg", 
       "High Flyers at Chartres", 
       `These supports, a type of flying buttress, transfers horizontal force from the high wall (left) downward through an arch toward the ground
         without blocking light to windows.`,
        gary);


photo( "flyingButtress2", 1500, 2247, "C", "flyingButtress2.jpg", "Flying Buttresses at Chartres", 
       `The double-arched structure shown here transfers weight from the high wall along the curve of the arch so 
        that the force is absorbed into the mass of the upright buttress (the heavy freestanding vertical structure)
        and directed downward to the ground. The columns that join the two arches stabilize the structure while the 
        open spaces between columns increase the light reaching the windows.`,
        gary);



photo( "flyingButtress3", 1560, 1170, "T", "flyingButtress3.jpg", 
       "Flying Buttresses with Two Arches connected by Columns | Chartres Cathedral", 
       `The double-arched structure shown here transfers weight from the high wall along the curve of the arch so that the force 
        is directed downward to the ground. 
        The columns that join the two arches stabilize the structure while reducing its weight and allowing light to 
        reach the windows.`,
        `Jill Geoffrion.  Source: 
         https://praywithjillatchartres.com/visit-with-jill-draft/introducing-the-chartres-cathedral-to-pilgrims/background-information-facts/`);

photo( "flyingButtress4", 1000, 1355, "T", "flyingButtress4.jpg", 
       "Flying Buttresses  | Chartres Cathedral", 
       `Look for the double-arched structure with the arches connected by columns.  
        These arches and the arch above help direct outward forces from from the high wall downward to the ground. `,
        gary);
photoOverlays("Double-Arch Flying Buttress with Columns", "Buttress Upright", "High Flyer");




photo( "franceAndSpain", 718, 769, "BL", "franceAndSpain.jpg", 
       "Heraldic Emblems of France and Spain",
       `Lower left of north transept rose, Chartres Cathedral. These emblems represent the ruling families of the 
        kingdoms of Castile (castles) and France (fleurs-de-lys) and signal that the donors were Blanche of Castile, 
        Queen of France,  her husband Louis VIII, and son Louis IX, succesive Kings of France. When Blanche was married, 
        the emblems of her father and husband were joined, as was traditional, in her coat of arms.`,
       `Photo by PtrQs.  Source: https://en.wikipedia.org/wiki/File:Chartres_RosetteNord_121_DSC08241.jpg`);


photo( "front",   2000, 3371,      "C",     "front",         "Chartres Cathedral, West Front",            "", 
       "Jörg Bittner Unna  Source=https://commons.wikimedia.org/wiki/File:Chartres_JBU01.JPG  Perspective and color modified by ggHendrix" );

photo( "Fulbert",   1054, 1492,      "BL",     "Fulbert",         
       "Bishop Fulbert Preaching in the Cathedral",            
       `This page from an 11<sup>th</sup>-century manuscript shows Bishop Fulbert at the right, holding a staff, speaking to a crowd. 
        The building is out of scale, as was the usual practice at the time – artists chose to use the space of the page to 
        show the people and their actions and reduce details of the setting to a fairly schematic representation. Nonetheless, 
        the artist has indicated that the east end of the building, behind Fulbert, is covered with a half dome, 
        and the people seem to enter through a tower at the west end. Illumination from the Martyrology and Necrology 
        of the Chapter of Chartres Cathedral, Bibliothèque Municipal de Chartres MS nouv. acq. 4, f.34 recto.`, 
       `© Bibliothèque Municipal de Chartres.<br>
        Source: https://arca.irht.cnrs.fr/ark:/63955/md54xg94hv26<br>
        Réserve de diffusion<br>
        Œuvre du domaine public : libre de droits<br>
        (Work in the public domain: royalty-free)` );

photo( "Fulbert_W38", 378, 551, "TR", "Fulbert_W38.jpg", 
       "Saint Fulbert with Church | Charles Lorin, 1927", 
       `Modern upper register of window 38,  <i>Les Miracles de Notre-Dame</i>. (Lowest circle and side panels are original; 
        upper registers were destroyed in 1816.)`,
       CIV + " Reference 8265da8312b7b2cb98f67617a420886b");

photo( "fulbertAtEnclosure", 1400, 2100,"C", "fulbertAtEnclosure.jpg", 
       "Bishop Fulbert with a Drawing of the Cathedral",
       `Sculpture from the choir enclosure wall, late 17th century, showing Fulbert holding an architectural drawing, 
        indicating he was the visionary behind the construction of the Romanesque cathedral.`,
       `Photo: GO69. Classified as a historic monument in the base Palissy, reference IM28000412 
        (https://pop.culture.gouv.fr/notice/palissy/IM28000412). Photo Source: 
        https://commons.wikimedia.org/wiki/File:Chartres_(28)_Cath%C3%A9drale_Notre-Dame_-_Tour_du_ch%C5%93ur_-_%C3%89v%C3%AAque_de_Chartres_07.jpg`);

photo( "fulbertBernardDamiano", 1000, 1650, "T", "fulbertBernardDamiano.jpg",
       "Bishop Fulbert | By Bernard Damiano, monumental statue on the parvis in front of Chartres Cathedral, 1997",
       "Erected by the City of Chartres",
       `Le Passant, CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0, via Wikimedia Commons.  Source: 
        https://commons.wikimedia.org/wiki/File:Fulbert_statue_parvis_cath%C3%A9drale_Chartres_Eure-et-Loir_France.jpg`);


// G     G     G     G     G     G     G     G     G     G     G     G     G     G     G     G     G     G     G     G    


photo( "glassWestWallInterior", 2000, 2958, "T", "glassWestWallInterior.jpg", 
       "View of the Interior of the West Wall", 
       `The three lancet windows, made in about 1150, survived the fire of 1194. 
        The rose window above them was added for the new, taller wall in about 1200.`,
       `Composed in Photoshop by ggHendrix from four CIV images placed on top of a lower resolution of the whole wall by 
        Ludvig14.  Source: https://commons.wikimedia.org/wiki/File:Chartres_Notre-Dame_Windows_WestRose_018_2905.jpg.
        The four CIV images are whole windows reference 143-A, 49-A, 50-A and 51-A. ` + CIV );

photo( "glassWestWallInterior_lancets", 1826, 1218, "N", "glassWestWallInterior_lancets.jpg", 
       "View Lanceet Windows of the West Wall", 
       `The three lancet windows, made in about 1150, survived the fire of 1194.`,
       `Composed in Photoshop by ggHendrix from four CIV images placed on top of a lower resolution of the whole wall by 
        Ludvig14.  Source: https://commons.wikimedia.org/wiki/File:Chartres_Notre-Dame_Windows_WestRose_018_2905.jpg.
        The three CIV images are whole windows reference  49-A, 50-A and 51-A. ` + CIV );

photo( "gothicConstruction", 607, 726, "B", "gothicConstruction.jpg", 
       "Construction of a Gothic Church with Stone Carvers in the Foreground and Stone Lifted to the Top of the Building",
       `Illustration by Jean Fouquet, <i>Solomon Supervising the Construction of the Temple of Jerusalem</i>, imagined as a Gothic cathedral. 
        15th-century illustration of Book VIII of the 1st-century Greek text <i>Antiquities of the Jews</i> by Flavius Josephus. 
        Commissioned for John, Duke of Berry, (BnF MS fr 247, f 163).`,
       `Bibliothèque nationale de France, MS fr 247, f 163 recto.<br>
        (Gallica: https://gallica.bnf.fr/ark:/12148/btv1b8452200r/f333) (ark:/12148/btv1b8452200r)<br>
        Permission to use: https://gallica.bnf.fr/accueil/fr/html/conditions-dutilisation-de-gallica` );


photo( "lift", 454, 304, "TR", "lift.jpg", 
       "A Lift for Stone | Detail. Illustration by Jean Fouquet",
       `From illustration in <i>Antiquities of the Jews</i> by Flavius Josephus`,
       `Bibliothèque nationale de France, MS fr 247, f 163 recto.<br>
        (Gallica: https://gallica.bnf.fr/ark:/12148/btv1b8452200r/f333) (ark:/12148/btv1b8452200r)<br>
        Permission to use: https://gallica.bnf.fr/accueil/fr/html/conditions-dutilisation-de-gallica` );



photo( "builders", 445, 196, "B", "builders.jpg", 
       "Workers in Stone and Glass |  Detail. Illustration by Jean Fouquet",
       `From illustration in <i>Antiquities of the Jews</i> by Flavius Josephus`,
       `Bibliothèque nationale de France, MS fr 247, f 163 recto.<br>
        (Gallica: https://gallica.bnf.fr/ark:/12148/btv1b8452200r/f333) (ark:/12148/btv1b8452200r)<br>
        Permission to use: https://gallica.bnf.fr/accueil/fr/html/conditions-dutilisation-de-gallica` );






photo( "grandview", 2000, 2573, "C", "grandview",
       "Grand View of the Interior of Chartres Cathedral",
       "Looking east from the narthex toward the altar.",
       "Ludvig14.  Source: https://commons.wikimedia.org/wiki/File:Chartres_Notre-Dame_Interior_018_2856.jpg" );

photo( "griffith", 1228, 1596, "T", "griffith.png", 
       "Welborn Barton Griffith Jr. (1901–1944) at West Point in 1925", 
       "",
       `From <i>The Howitzer: The Yearbook of the United States Corps of Cadets</i>, 1925, page 36.  Public Domain.
        Source: https://commons.wikimedia.org/wiki/File:Welborn_Barton_Griffith_Jr._(1901%E2%80%931944)_at_West_Point_in_1925.png`);


photo( "grisaille", 444, 1300, "T", "grisailleW27a.jpg", 
       "13<sup>th</sup>-century Grisaille Window in the North Wall of the Choir Aisle | Window 27a",  
       "",
       PaintonCowen + "Source= https://www.therosewindow.com/pilot/Chartres/w27a.htm");




// H     H     H     H     H     H     H     H     H     H     H     H     H     H     H


photo( "hakone", 1573, 1179, "TL", "hakone.jpg",
        "Stained-Glass Tower at Hakone Open-Air Museum in Japan | Gabriel Loire",
        "",
        "Courtesy of Philip Grant Hendrix");


//  I     I     I     I     I     I     I     I     I     I     I     I     I     I     I



photo( "indianBelt", 676, 40, "N", "indianBelt.jpg", 
       "17<sup>th</sup>-Century Shell-Bead Belt", 
       `Given by American Indian tribes, the Hurons and the Abenakis, who were evangelized by the French.
        The Latin writing says "The virgin who will give birth -- The Hurons' vow."<br>
        <ref- key="legendsDruids">Legend</ref-> says the words "<i>Virgini Pariturae</i>" were inscribed on a Druid statue and that
        this statue of a seated woman with a child was shown to the first Christian missionaries 
        to Chartres upon their arrival.`, 
       NDC + `<br>Source: https://www.cathedrale-chartres.org/en/cathedrale/monument/the-treasure/
              <br>Image: https://www.cathedrale-chartres.org/wp-content/uploads/2021/04/cathedrale-tresor%C2%A9Service-patrimoine-et-inventaire-de-la-re%CC%81gion-Centre-Val-de-Loire-exvoto-IVR24_20142800141NUC2A-600x109.jpg`);



photo( "infancy", 2000, 4047, "N", "infancy.jpg", "The Infancy of Christ | Detail, window 50",
       `From the central lancet of the west façade, Chartres Cathedral, dating from the 
        Romanesque predecessor of the current structure, ca. 1150.`,
       CIV + " Reference: 23f758bb25856e39b780a3cc1baed1bc");
photoOverlays( "Annunciation", "Visitation", "Nativity", "Annunciation to shepherds", "Herod and scholars", "Magi visit Herod",
               "Adoration of Magi", "Magi return home", "Presentation in the Temple", "Magi's dream",
               "Massacre of the innocents", "flight to Egypt", "Return from Egypt");

// J     J     J     J     J     J     J     J     J     J     J     J     J     J     J     J     J     J     J


photoReuse( "jamb", "portalParts", "Jambs of a Portal", "The jambs are highlighted.", "Jambs (narrow)");


photo( "joachimEnclosure",640, 960, "BL", "joachimEnclosure.jpg", 
       "Annunciation to Joachim | Jean Soulas, 1519", 
       `First Scene of the Choir Enclosure sculptures.  <ref->Annunciation</ref-> of the birth of the Virgin Mary 
        to Joachim, husband of Anne and father of Mary`,
       `GO69, CC BY-SA 4.0 <https://creativecommons.org/licenses/by-sa/4.0>, via Wikimedia Commons,
        Source: 
        https://commons.wikimedia.org/wiki/File:Chartres_(28)_Cath%C3%A9drale_Notre-Dame_-_Tour_du_ch%C5%93ur_-_Annonce_de_la_naissance_de_la_Vierge_%C3%A0_Joachim_-_01.jpg`);


photo( "johnBaptist", 841, 1236, "T", "johnBaptist.jpg", 
       "John the Baptist with the Lamb of God",
       "Column statue from the right jamb of the center portal of the north transept",
       `Harmonia Amanda, CC BY-SA 3.0 <https://creativecommons.org/licenses/by-sa/3.0>, via Wikimedia Commons.
        Source: https://commons.wikimedia.org/wiki/File:Cathedrale_nd_chartres_nord049.jpg`);



photo ("julien_W21", 724, 724, "T", "julien_W21.jpg", 
       "Saint Julien Ferries Christ Across a River | Detail, window 21, Life of Saint Julien",
       "",
       CIV + "  Reference: 80c1ca5bd27d5bee89dbbd50e8995c20");




// L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L  L


photo( "labyrinth", 2000, 1454, "C", "labyrinth.jpg", 
       "The Labyrinth at Chartres", 
       "",
       `Patrick from Compiègne, France, CC BY-SA 2.0 <https://creativecommons.org/licenses/by-sa/2.0>, via Wikimedia Commons. Source: 
        https://commons.wikimedia.org/wiki/File:Chartres_(Eure-et-Loir)_-_Cath%C3%A9drale_Notre-Dame_-_Le_labyrinthe_(40894318303).jpg`);

photo( "labyrinthJillGeoffrion", 1112,1000, "C", "labyrinthJillGeoffrion", "The Labyrinth, Top View", "", "Jill Geoffrion")

photo( "lastJudgmentWRose", 2000, 1050, "B", "lastJudgmentWRose.jpg", 
       "Scenes from the Last Judgment | west rose window",
        `Lower center: The Archangel Michael weighs souls as devils attempt to tip the scales.  
         Lower left: Those found righteous wear crowns and are escorted to Heaven by an angel.
         Lower right: A devil drives the condemned  toward Hell.
         Above and not shown in this photo, Christ sits on the throne in judgment.`,
         CIV + " Reference: 5e8bf7ddae308eb00809edc157342a01");

photo ( "levesChurch1", 2000, 2141, "TL", "levesChurch1.jpg",
        "Miraculous Victory over the Vikings at Lèves |  Gabriel Loire, 1956, Church of Saint-Lazare at Lèves",
        `This small scene from a large wall of glass shows Bishop Gantelme 
         of Chartres presenting the <i><ref->sancta camisa</ref-></i> on the ramparts, blinding the Vikings,
         who were chased and defeated at Lèves.`,
        gary);


photo ( "levesChurch2", 1500, 2836, "BL", "levesChurch2.jpg",
        "<i>Window for the Altar</i> at the Church of Saint-Lazare, Lèves | Gabriel Loire",
        "",
        gary);

photoReuse( "liberalArts", "RPortalsRight_top", "The Seven Liberal Arts", "Sculpture above the Right Portal of the West Façade", "Seven liberal arts");


photo( "passionWin_all", 1400, 5042, "N", "passionWin_all.jpg",
       "Passion Window",
       "",
       CIV + " Vitrail 51-A Reference: 99c3230ed888e94f856277807fbeae6a");

photo( "passionWin_1", 1400, 725, "N", "passionWin_1.jpg",
       "Row 1 | Detail, window 51, Passion Window",
       "",
       CIV + " Vitrail 51-A Reference: 99c3230ed888e94f856277807fbeae6a");


photo( "passionWin_2", 1400, 697, "N", "passionWin_2.jpg",
       "Row 2 | Detail, window 51, Passion Window",
       "",
       CIV + " Vitrail 51-A Reference: 99c3230ed888e94f856277807fbeae6a");


photo( "passionWin_3", 1400, 670, "N", "passionWin_3.jpg",
       "Row 3 | Detail, window 51, Passion Window",
       "",
       CIV + " Vitrail 51-A Reference: 99c3230ed888e94f856277807fbeae6a");


photo( "passionWin_4", 1335, 669, "N", "passionWin_4.jpg",
       "Row 4 | Detail, window 51, Passion Window",
       "",
       CIV + " Vitrail 51-A Reference: 99c3230ed888e94f856277807fbeae6a");


photo( "passionWin_5", 1345, 670, "N", "passionWin_5.jpg",
       "Row 5 | Detail, window 51, Passion Window",
       "",
       CIV + " Vitrail 51-A Reference: 99c3230ed888e94f856277807fbeae6a");


photo( "passionWin_6", 1343, 670, "N", "passionWin_6.jpg",
       "Row 6 | Detail, window 51, Passion Window",
       "",
       CIV + " Vitrail 51-A Reference: 99c3230ed888e94f856277807fbeae6a");


photo( "passionWin_7", 1377, 844, "N", "passionWin_7.jpg",
       "Row 7 | Detail, window 51, Passion Window",
       "",
       CIV + " Vitrail 51-A Reference: 99c3230ed888e94f856277807fbeae6a");






photo( "lifeOfChrist_all", 2000, 5160, "N", "lifeOfChrist_all.jpg",
       "The Life of Christ Window",
       "",
       CIV + " Vitrail 50-A Reference: 23f758bb25856e39b780a3cc1baed1bc");

photo( "lifeOfChrist_1", 1400, 500, "N", "lifeOfChrist_1.jpg",
       "Row 1 | Detail, window 50, Life of Christ",
       "",
       CIV + " Vitrail 50-A Reference: 23f758bb25856e39b780a3cc1baed1bc");

photo( "lifeOfChrist_2", 1410, 500, "N", "lifeOfChrist_2.jpg",
       "Row 2 | Detail, window 50, Life of Christ",
       "",
       CIV + " Vitrail 50-A Reference: 23f758bb25856e39b780a3cc1baed1bc");

photo( "lifeOfChrist_3", 1400, 482, "N", "lifeOfChrist_3.jpg",
       "Row 3 | Detail, window 50, Life of Christ",
       "",
       CIV + " Vitrail 50-A Reference: 23f758bb25856e39b780a3cc1baed1bc");

photo( "lifeOfChrist_4", 1400, 479, "N", "lifeOfChrist_4.jpg",
       "Row 4 | Detail, window 50, Life of Christ",
       "",
       CIV + " Vitrail 50-A Reference: 23f758bb25856e39b780a3cc1baed1bc");

photo( "lifeOfChrist_5", 1400, 467, "N", "lifeOfChrist_5.jpg",
       "Row 5 | Detail, window 50, Life of Christ",
       "",
       CIV + " Vitrail 50-A Reference: 23f758bb25856e39b780a3cc1baed1bc");

photo( "lifeOfChrist_6", 1400, 469, "N", "lifeOfChrist_6.jpg",
       "Row 6 | Detail, window 50, Life of Christ",
       "",
       CIV + " Vitrail 50-A Reference: 23f758bb25856e39b780a3cc1baed1bc");

photo( "lifeOfChrist_7", 1400, 473, "N", "lifeOfChrist_7.jpg",
       "Row 7 | Detail, window 50, Life of Christ",
       "",
       CIV + " Vitrail 50-A Reference: 23f758bb25856e39b780a3cc1baed1bc");

photo( "lifeOfChrist_8", 1400, 470, "N", "lifeOfChrist_8.jpg",
       "Row 8 | Detail, window 50, Life of Christ",
       "",
       CIV + " Vitrail 50-A Reference: 23f758bb25856e39b780a3cc1baed1bc");


photo( "lifeOfChrist_9", 1400, 953, "N", "lifeOfChrist_9.jpg",
       "Row 9 | Detail, window 50, Life of Christ",
       "",
       CIV + " Vitrail 50-A Reference: 23f758bb25856e39b780a3cc1baed1bc");



photo( "lightShowCol", 1260, 2428, "T", "lightShowCol", "Column Statues", "Illuminated, hypothetical medieval color scheme", gary );


photo( "lightShowNorth", 2000, 1335, "C", "lightShowNorth", "Light Show on North Façade", "Center, Christ and Mary Enthroned in Heaven", gary );

photo( "lightShowWest", 1802, 2956, "T", "lightShowWest", "Light Show on West Façade", "", gary );

photo( "lightShowWest2", 2000, 1335, "TL", "lightShowWest2", "Light Show on West Façade", "", gary );

photoReuse( "lintel", "portalParts", "Lintel of a Portal", "The lintel is the highlighted area.", "Lintel");

photo( "loire", 350, 480, "B", "loire.jpg",
       "Loire's Signature – Loire/Chartres",
       "From a window of of the Picasso Pavilion, Hakone, Japan",
       "Courtesy of Gwendolyn Meraz");

        
photo( "louisIX", 1600, 1143, "R", "louisIX", 
       "Louis IX of France | Detail depicted in the Moralized Bible of Saint Louis, ca. 1227-34, Morgan Library MS M.240, fol. 8.",
       `King Louis IX of France, right, canonized as Saint Louis, reigned from 1226 to 1270. 
        He attended the consecration of Chartres Cathedral in 1260.
        His mother, Blanche of Castile, left, was his mentor and served as regent during his minority. `,
       `From the Bible of St Louis, c. 1230.  Public domain. <br>
        Photographer: RAEUHtEGAy7O3Q at Google Cultural Institute. <br>
        Source: https://commons.wikimedia.org/wiki/File:Blanche_of_Castile_and_King_Louis_IX_of_France%3B_Author_Dictating_to_a_Scribe_-_Google_Art_Project.jpg`);


photo( "lubinBelt", 650, 491, "R", "lubinBelt.jpg", 
       "A Monk on Horseback Gives Saint Lubin a Belt Decorated with Letters of the Alphabet | Detail, window 45, Life of Saint Lubin",
       "Inspired by the letters on the belt, Lubin learns to read.",  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w45-63-29.htm");


photo( "lubinReads", 650, 600, "TR", "lubinReads.jpg", 
       "Saint Lubin Reads as Fellow Goat Herder Drinks Wine | Detail, window 45, Life of Saint Lubin", 
       "",
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w45-63-31.htm");





photo( "lubinMass", 650, 605, "R", "lubinMass.jpg", 
       "Saint Lubin using Wine in the Celebration of a Mass | Detail, window 45, Life of Saint Lubin",
       "",
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w45-63-24.htm");



photo( "lubinTavern", 650, 433, "R", "lubinTavern.jpg", 
       "Wine Being Sold at a Tavern | Detail, window 45, Life of Saint Lubin",
       "",  
       PaintonCowen + "Source= https://www.therosewindow.com/pilot/Chartres/w45-63-21.htm");

photo( "lukeOnJeremiah", 605, 1200, "N", "lukeOnJeremiah.jpg",
       "Luke on the Shoulders of Jeremiah | Detail.  window 122-B",
       "",
       CIV + " Vitrail 122-B | 122-B.jpg<br>Reference: 9235526fe00ef9c6b6ec81f6e0914537");



// M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M  M


photo( "magi", 1787, 821, "TL", "magi.jpg", "The Magi Visit Mary and Jesus | Detail, window 50",
       `From center lancet of west wall, Chartres Cathedral.  
        Note the star guiding the wise men at the upper right of the left panel, and the gifts they carry.`,
       CIV + " Reference: 23f758bb25856e39b780a3cc1baed1bc");

photo( "manOverMan", 1438, 2000, "N", "manOverMan.jpg",
       "Man over Man, from lancets at the ends of the north and south transepts",
       `The end walls of the transepts feature images of men over men.
        At left, from the south wall, Evangalest Luke is carried on the shoulders of Old Testament prophet Jeremiah.
        At right, from the north wall, good king Solomon tramples over bad king Jeroboam.`,
       `Composite by ggHendrix frrom photos by CIV` + CIV);

photo( "martyrsChapel", 1920, 2415, "C", "martyrsChapel", 
       "View into the Martyrs Chapel",
       `Now dedicated to the Sacred Heart of Mary, it holds one of the two surviving fragments of the
            Virgin’s garment known as the <i>sancta camisa</i>`,
       " BjornT, English Wikipedia project. Public ddomain. Source: https://commons.wikimedia.org/wiki/File:Kapelle_Chartres.jpg");


photo( "maryCoronationW42", 650, 598, "TL", "maryCoronationW42.jpg", 
       "The Coronation of the Virgin Mary | Detail, window 42, Glorification of the Virgin",
       "Window 42 is on the south side of the nave.",  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w42-23.htm");


photo( "maryNPortal", 533, 670, "T", "maryNPortal.png", 
       "Mary Seated on a Heavenly Throne Next to Her Son, Christ",
       "From tympanum of the central portal of the north transept",
       columbia( "Stephen Murray", "https://mcid.mcah.columbia.edu/image/1107_00387"));

photo( "maryStory", 800, 2965, "N","maryStoryWindow1M.jpg", 
       "Life of the Virgin | window 28b",
       "",
       " Micheletb. Source: https://commons.wikimedia.org/wiki/File:Chartres_28d_-corrected.jpg");


photo( "maryStoryWindow_r1", 2000, 789, "N", "maryStoryWindow_r1.jpg", 
       "Joachim and Anne | Detail of  window 28b, Life of the Virgin Mary", 
       "",
       " Micheletb. Source: https://commons.wikimedia.org/wiki/File:Chartres_28d_-corrected.jpg");



photo( "maryStoryWindow_r2", 2000, 874, "N", "maryStoryWindow_r2.jpg", 
       "Annunciations to Joachim and Anne; and the Meeting at the Golden Gate | Detail, window 28b, Life of the Virgin Mary", 
       "",
       " Micheletb. Source: https://commons.wikimedia.org/wiki/File:Chartres_28d_-corrected.jpg");



photo( "maryStoryWindow_r3", 2000, 910, "N", "maryStoryWindow_r3.jpg", 
       "Joachim and Anne; Birth of the Virgin; The Infant Mary is Bathed | Details, window 28b Life of the Virgin", 
       "",
       " Micheletb. Source: https://commons.wikimedia.org/wiki/File:Chartres_28d_-corrected.jpg");


photo( "maryStoryWindow_r4", 2000, 920, "N", "maryStoryWindow_r4.jpg", 
       "Joachim and Anne bring Mary to the Temple; Mary in School; Mary with Joseph, whose Rod has Flowered | Detail, window 28b, Life of the Virgin", 
       "",
       " Micheletb. Source: https://commons.wikimedia.org/wiki/File:Chartres_28d_-corrected.jpg");

photo( "maryStoryWindow_r5", 2000, 789, "N", "maryStoryWindow_r5.jpg", 
       "Marriage of Mary and Joseph; the Annunciation; the Visitation | Detail, window 28b, Life of the Virgin", "",
       " Micheletb. Source: https://commons.wikimedia.org/wiki/File:Chartres_28d_-corrected.jpg");

photo( "maryStoryWindow_r6", 2000, 911, "N", "maryStoryWindow_r6.jpg", 
       "Nativity; Annunciation to the Shepherds; Presentation in the Temple | Detail, window 28b, Life of the Virgin", "",
       " Micheletb. Source: https://commons.wikimedia.org/wiki/File:Chartres_28d_-corrected.jpg");

photo( "maryStoryWindow_r7", 2000, 878, "N", "maryStoryWindow_r7.jpg", 
       "King Herod; Two Magi Following the Star; Third Magus Offering Gift to the Infant Christ | Detail, window 28b, Life of the Virgin", 
       "",
       " Micheletb. Source: https://commons.wikimedia.org/wiki/File:Chartres_28d_-corrected.jpg");

photo( "maryStoryWindow_r8", 2000, 807, "N", "maryStoryWindow_r8.jpg", 
       "Flight into Egypt; Massacre of the Innnocents; Herod Ordering the Massacre | Detail, window 28b, Life of the Virgin", "",
       " Micheletb. Source: https://commons.wikimedia.org/wiki/File:Chartres_28d_-corrected.jpg");

photo( "maryStoryWindow_r9", 2000, 942, "N", "maryStoryWindow_r9.jpg", 
       "Christ Blessing | Detail, window 28b, Life of the Virgin", 
       "",
       " Micheletb. Source: https://commons.wikimedia.org/wiki/File:Chartres_28d_-corrected.jpg");

photo( "mg_kimEnJoong", 550, 800, "C", "NDC-crypte-découvrir-65-2020-IMG_8708.jpg",
       "Kim En Joong, Stained-glass window, Crypt Chapel of Saint Yves, 2006",
       "Kim En Joong, a Korean cleric, designed this window to express the emotions of prayer.",
       NDC + `Source: https://www.cathedrale-chartres.org/en/cathedrale/monument/an-exceptional-place/the-crypt/
              Image: https://www.cathedrale-chartres.org/wp-content/uploads/2020/12/NDC-crypte-de%CC%81couvrir-65-2020-IMG_8708.jpg`);

photo( "mg_loire1929", 491, 730, "C", "ressources-crypte-SAV-art-1-2025-Mille-ans-crypte-vivante-01©NDC.jpg",
       "Fulbert the Builder | Gabriel Loire, Stained-glass window in the crypt chapel of Saint Fulbert, Chartres Cathedral, 1929",
       "",
       NDC + `Source:  https://www.cathedrale-chartres.org/en/mediasrc/a-thousand-years-a-living-crypt/
              Image: https://www.cathedrale-chartres.org/wp-content/uploads/2025/02/ressources-crypte-SAV-art-1-2025-Mille-ans-crypte-vivante-01%C2%A9NDC.jpg`);


photo( "mg_madeleineCryptLobin", 2000, 2600, "T", "mg_madeleineCryptLobin.jpg",
       "Mary Magdalene at the Foot of the Cross | Lorin Workshops, Tours, 1860-61. In the crypt chapel of Mary Magdeleine, Chartres Cathedral",
       "",
       `Le Passant, CC BY-SA 4.0 <https://creativecommons.org/licenses/by-sa/4.0>, via Wikimedia Commons
        Source: 
        https://commons.wikimedia.org/wiki/File:Chapelle_Sainte-Marie-Madeleine_Lobin_Tours_1860-1861_crypte_cath%C3%A9drale_de_Chartres_(Eure-et-Loir,_France).jpg`);


photo( "mg_wallOfLight", 592, 800, "C", "NDC-crypte-découvrir-66-DSC09921.jpg",
       "Wall of Light | U. Zembok, in the crypt of Chartres Cathedral, screening the baptistry area",
       "",
       NDC + `Source: https://www.cathedrale-chartres.org/en/cathedrale/monument/an-exceptional-place/the-crypt/
              Image: https://www.cathedrale-chartres.org/wp-content/uploads/2020/12/NDC-crypte-de%CC%81couvrir-66-DSC09921-222x300.jpg`);

photo( "mg_windoIntoHeaven", 600, 800, "T", "NDC-crypte-découvrir-67-IMG_8186.jpg",
       `Mary's Window into Heaven (<i>Marie Porte du Ciel</i>) | 
        Henri Guérin.  In the Chapel of Notre-Dame de Sous-Terre, crypt, Chartres Cathedral`,
       "",
       NDC + `Source: https://www.cathedrale-chartres.org/en/cathedrale/monument/an-exceptional-place/the-crypt/
              Image: https://www.cathedrale-chartres.org/wp-content/uploads/2020/12/NDC-crypte-de%CC%81couvrir-67-IMG_8186-225x300.jpg`);




photo( "miraclesWin_bishops", 795, 652, "T", "miraclesWin_bishops.png",
       "Bishops  Ivo and Fulbert (Modern) | Detail, window 38, <i>Miracles of Notre-Dame</i>",
       "Bishop Fulbert is on the right.",
       CIV + " 38-A-24 Reference: 8265da8312b7b2cb98f67617a420886b");


photo( "miraclesWin_carts", 2070, 859, "L", "miraclesWin_carts.jpg",
       "Cartloads of Goods Given to Rebuild the Cathedral | Detail, window 38, Miracles of Notre-Dame",
       "The carts, pulled by people rather than draft animals, are coming to the statue of the Virgin, center, from the left and the right.",
       "ggHendrix splice based on CIV." + CIV + " 38-A-4  Reference: ac51a14b04933fdff440d857838164dc, 38-A-6 & 38-A-7");


photo( "miraclesWin_child", 567, 992, "BR", "miraclesWin_child.png",
       "Healing of a Child? | Detail, window 38, Miracles of Notre-Dame",
       "",
       CIV + " 38-A-8 Reference: 0a34f40588be9c30940108f90b3f025d");

photo( "miraclesWin_healing", 785, 624, "TL", "miraclesWin_healing.png",
       "Healing Miracles | Detail, window 38, Miracles of Notre-Dame",
       "",
       CIV + " 38-A-21 Reference: 2638221a9c7b40638b495f1fac4734f9");

photo( "miraclesWin_lowQuatrefoil", 900, 836, "C", "miraclesWin_lowQuatrefoil.jpg", 
       "Lower Quatrefoil | Detail, window 38, Miracles of Notre-Dame",
       `Worshipers vinerate a statue of the Virgin, as she watches from heaven`,
       CIV + " Vitrail 38-A Reference: c729615df4869de429e4fe7919e1edea");

photo( "miraclesWin_statue", 859, 859, "C", "miraclesWin_statue.jpg", 
       "Veneration of a Statue of the Virgin | Detail, window 38, Miracles of Notre-Dame",
       "",
       CIV + " 38-A-4  Reference: ac51a14b04933fdff440d857838164dc");

photo( "miraclesWin_Theophilus", 567, 992, "TR", "miraclesWin_Theophilus.png",
       "Mary Retrieves Contract from the Devil for Theophilus, who Sold his Soul for Wealth and Power | Detail, window 38, Miracles of Notre-Dame",
       "",
       CIV + " 38-A-23  Reference: 2cd20d6782c0ad73d0a08512c04b81d5");




photo( "modesta", 233, 520, "T", "modesta.jpg", 
       "Saint Modesta | northwest corner of the north porch, Chartres Cathedral", 
       "",
       "Andreas F. Borchert  Source: https://commons.wikimedia.org/wiki/File:Chartres_Cathedral_North_Porch_NW_2007_08_31.jpg" );


photo( "modestaW17", 735, 844, "N", "modestaW17.jpg", 
       "Scenes from the story of Saint Modesta | Detail, window 17, Lives of Savinian & Potentian",
       `Taken from the top two rows of the window. Lower left: Saint Modesta brings food to saints in prison.  
        Lower right: Saint pulls a body from a well.
        Top: Modestaa is executed as the authority at right (perhaps her own father) gives the order.  
        The hand of God reaches down to bless her.`,
       CIV);



// NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN N NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN


photo( "nicholasDonors_W29", 759, 850, "TR", "nicholasDonors_W29.jpg", 
       "Donor Geoffrey Chardonnel, Chancellor of Paris, Praying before a Statue of the Virgin and Child | Detail, window 29b",
       `The statue depicted may be a predecessor of the current Notre-Dame du Pilier.`,
       CIV + "  Reference: 4ebc1237e5e931b66a6fd724115229a2");

photo( "noah", 2000, 1592, "BL", "noah.jpg", 
       "Narrative Stained Glass with Scenes from the Story of Noah | Detail, window 47, the Story of Noah", 
       `Animals approach in pairs at left and right as Noah's ark rides the floodwaters.
        Above, people and animals drowning.`,
       columbia( "Zachary Stewart", "https://mcid.mcah.columbia.edu/image/1107_00519"));

photo( "northPortals", 2354, 2160,  "TR", "northPortals.png", 
       "Exterior View of the North Façade and Portals",
       "",
       columbia( "Stephen Murray", "https://mcid.mcah.columbia.edu/image/1107_00378"));


photo( "northPortalsCenterNight", 2268, 1964, "B", "northPortalsCenterNight.jpg", 
       "Night Light Show, Central Portal, North Façade | Chartres Cathedral",
       "The nighttime projection of light onto the stone suggests the original coloring.",
        "Gary Hendrix.  Used  by permission.");


photo( "northPortalsCentral", 1342, 1511,  "N", "northPortalsCentral.png", 
       "Central Portal of the North Façade | Chartres Cathedral",
       "",
       columbia("Stephen Murray", "https://mcid.mcah.columbia.edu/image/1107_00387"));
photoOverlays("Death of Mary", "Assumption of Mary", "Mary with Christ in Heaven", "Saint Anne", "Old Testament figures");



photo( "northPortalsCentralClose", 663, 310,  "T", "northPortalsCentralClose.jpg", 
       "Central Portal of the North Façade | Chartres Cathedral",
       "Saint Anne with her child Mary are at the center.",
        columbia( "Stephen Murray", "https://mcid.mcah.columbia.edu/image/1107_00387"));



photo( "northPortalsCentralCloseup", 2000, 1001, "N", "northPortalsCenterCloseup.png", 
       "Closeup of Central Portal of the North Façade | Chartres Cathedral",
       "",
       columbia( "Stephen Murray", "https://mcid.mcah.columbia.edu/image/1107_00387"));
photoOverlays("Death of Mary", "Assumption of Mary", "Mary with Christ in Heaven", "Saint Anne");


photo( "northPortalsLeft", 2400, 1888,  "C", "northPortalsLeft.jpg", 
       "Left Portal of the North Façade | Chartres Cathedral",
       "",
       `Ludvig14.  Sourrce: https://commons.wikimedia.org/wiki/File:Chartres_Notre-Dame_018_3288.jpg`);

photo( "northPortalsLeftCloseup", 2750, 1833, "C", "northPortalsLeftCloseup.png", 
       "Closeup of Left Portal of the North Façade | Chartres Cathedral",
       "",
       columbia( "Zachary Stewart", "https://mcid.mcah.columbia.edu/image/1107_00415"));
photoOverlays( "Nativity", "Annunciation to Shepherds", "Adoration of the Magi", "Dream of the Magi", "Angels bearing candles",
               "Wise Virgins", "Foolish Virgins", "Virtues" );


photo( "northPortalsLeftCols", 1112, 785, "N", "northPortalsLeftCols.png", "Column Statues | left portal of north façade, Chartres Cathedral",
       "Two photos.",
       `Ludvig14.  Source: https://commons.wikimedia.org/wiki/File:Chartres_Notre-Dame_018_3288.jpg`);
photoOverlays( "Annunciation", "Visitation", "Saint Joseph", "Zachariah" );


photo( "northPortalsRight", 2807, 1934, "N", "northPortalsRight.png", 
       "Right Portal of the North Façade | Chartres Cathedral",
       "",
       columbia( "Andrew Tallon", "https://mcid.mcah.columbia.edu/image/1107_00085") );
photoOverlays( "Judgment of Solomon", "Patience of Job", "Angels", "Samson", "Gideon", "Esther", "Judith", "Tobit",
               "Balaam", "Queen of Sheba", "Solomon", "Jesus Sirach or Zerubbabel", "Asenath, wife of the Patriarch Joseph",
               "Joseph the Patriarch" );

// NO LONGER USED: northRoseAll
photo( "northRoseAll", 611, 1024, "T", "northRoseAll.jpg", "North Rose Window",
       "",
       "PtrQs.  See:https://commons.wikimedia.org/wiki/File:Chartres_RosetteNord_121_DSC08241.jpg");


photo( "northRoseAndLancets", 2000, 2972, "T", "northRoseAndLancets.jpg", 
       "North Rose Window and Lancets | Chartres Cathedral", 
       "",
       "Rolf Kranz.  Source: https://commons.wikimedia.org/wiki/File:121-122_Chartres,_Nordrose_mit_Langfenstern.jpg");


photo( "northRoseMadonna", 615, 617, "C", "northRoseMadonna.jpg", 
       "Virgin and Child | north rose window, Chartres Cathedral", 
       "",
       CIV + ` Source: https://nx-chartres.s3.eu-west-3.amazonaws.com/etags/e13db881f3d4370930faf4f1612d4d3f`);

photo( "northRoseSection", 1600, 1111 ,  "N", "northRoseSection.jpg",
       "Section from North Rose Window, Chartres",
       `Section showing content of concentric rings.  The center of the rose, at the lower left in the photo, depicts the the Virgin and child.  
        First ring: doves and angels.
        Second ring: Kings of Israel (including here David, Solomon, Abijam and Jehoshaphat).
        Third ring: prophets (including here Jonah and Nahum)`,
       CIV + `<br>Source: https://chartres-prod-d86d54219d40.herokuapp.com/d/sites/0/plans/dbed701c-f099-4314-abf3-f11391344dd2
              <br> Vitrail 121-A | Rose Nord Glorification de la Vierge
              <br> Reference: e13db881f3d4370930faf4f1612d4d3f`);



photo( "notreDameDeSousTerre", 1331, 2000, "T", "notreDameDeSousTerre.jpg", 
       "<i>Notre-Dame de sous-Terre</i> | 1964, cult statue in the crypt, Chartres Cathedral", 
       `Our Lady of the underground. The original was burned in the French Revolution. 
        This replica was created in 1964 on the basis of drawings of the original.`,
       gary);

photo( "notreDameDuPilier", 2000, 3000, "C", "notreDameDuPilier.jpg", "<i>Notre-Dame du Pilier</i>", "Our Lady of the Pillar", gary);

photo( "notreDameDuPilier2", 1120, 1680, "T", "notreDameDuPilier2.jpg", 
       "<i>Notre-Dame du Pilier</i> (Our Lady of the Pillar) | wooden sculpture, 16<sup>th</sup> century", 
       "",
       "By GO69. Source: https://commons.wikimedia.org/w/index.php?curid=92623380");

photo( "notreDameDuPilierChapel", 2000, 1333, "T", "notreDameDuPilierChapel.jpg", 
       "Chapel of <i>Notre-Dame du Pilier</p>", 
       "",
       "Marianne Casamance - Own work, CC BY-SA 3.0. Source: https://commons.wikimedia.org/w/index.php?curid=27975045");

photo( "notreDameDuPilier_BA", 996, 742, "N", "notreDameDuPilier_BA.jpg",
       "Before and After Cleaning.  <i>Notre-Dame du Pilier</i>", 
       "",
       `Dennis Aubrey.  source: https://vialucispress.wordpress.com/2015/07/04/restoration-in-miniature-notre-dame-du-pilier-dennis-aubrey/` );


// OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO



photo( "organ", 2000, 1325, "T", "organ.jpg", "The Organ at Chartres Cathedral", 
       "Built by Robert Filleul in 1542. 67 stops. 4,000 pipes.",
       `Patrick Monchicourt from Compiègne, France.  
        Source: https://commons.wikimedia.org/wiki/File:Chartres_(Eure-et-Loir)_-_Cath%C3%A9drale_Notre-Dame_-_Grand_orgue_(40900747923).jpg`);

photo( "Oriflamme", 214, 299, "N", "oriflamme.jpg", 
       "Saint Denis Presents the Oriflamme to Donor Jean Clement | Detail, window 116b",
       "",
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w116b-whole.htm");


// P     P     P     P     P     P     P     P     P     P     P     P     P     P     P     P     P     P



photo( "passion", 1200, 1125, "T", "passion.jpg", 
       "Descent from the Cross | Detail of window 51, The Passion of Christ", 
       "",
       CIV + "Médaillon 51-A-08. Source: https://chartres-prod-d86d54219d40.herokuapp.com/d/sites/0/plans/dbed701c-f099-4314-abf3-f11391344dd2");

photo( "paulTrouilloud", 1400, 844, "TR", "paulTrouilloud.jpg",
       "Mr. Paul Trouilloud of Chartres Sanctuaire de Monde Examines Restoration Work",
       `Mr. Trouilloud, on behalf of AFC, entered into an agreement with the French State in which AFC agreed to contribute over $500,000 in funding
        for the restoration of windows in  Bays 117 and 125.`,
       gary);

photo( "peterMauclerc", 2000, 1994, "T", "peterMauclerc.jpg", 
       "Pierre Mauclerc | Donor of south transept rose and lancet windows. Detail, window 122e", 
       "Window 122e.  South transept.",
       gary);

photo( "peterMauclercHorse", 600, 600, "C", "peterMauclercHorse.jpg",
       "Peter Mauclerc as Knight on Horse | window 124-C",
       "",
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w124c-whole.htm");

photo( "peterSavinian", 812, 1049, "BR", "peterSavinian .jpg",
       "Saint Peter Sending Savinian, Potentien and Altin to France |  Detail, window 17",
       "Eventually, Altin reached Chartres with Edoald, a man they convert during the journey.",
       CIV);

photo( "piatAndApse", 2000, 1334, "N", "piatAndApse.jpg", 
       "Northeast View of Chartres Cathedral", 
       "The Saint Piat Chapel  is at the left.  Note radiating chapels at lower right and flying butresses above.",
       "Andreas F. Borchert  Source: https://commons.wikimedia.org/wiki/File:Chartres_Cathedral_St_Piat_Chapel_and_Apsidal_Chapels_2007_08_31.jpg");



photo( "piatColumn", 1393, 2110, "R", "piatColumn.jpg",
        `Column Figure of Saint Piat |
         Right <ref->embrasure</ref-> of the left portal of the south porch, Chartres Cathedral`,
       "",
       `Seudo.  Public Domain. Source: https://commons.wikimedia.org/wiki/File:Chartres_-_south_porch_-_left_bay_-_right_part.jpg`);

photo( "piatInChapel", 228, 580, "C", "piatInChapel.jpg", 
       "Saint Piat | Detail of the east window of the Saint Piat Chapel ",
       "This lancet is at the far end of the Saint Piat Chapel as you cross the bridge.",
       PaintonCowen + `Sourcee: https://therosewindow.com/pilot/Chartres/St-Piat-w0-CD.htm`);


photo( "piatWnd", 438, 570, "C", "piatWnd.jpg", 
       "Saint Piat Window | Stained-glass window with figure on grisaille glass, 14<sup>th</sup> century", 
       "Window 6, above the door at the entrance to Saint Piat's Chapel and the Treasury.",  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w06%20fiat.htm");



photo( "plan1900", 750, 473,    "N", "plan1900.png", 
       " Ground Plan of Chartres Cathedral | with additions from 1270 through the present", 
       "", 
       "Public domain.  Overlays by Gary Hendrix.");
photoOverlays( "Sacristy/Vestry. 1270-1280",
               "Chapter House / Chapel of Saint Piat. 1323-1358",
               "Vendome Chapel. 1417", "Clock Pavilion. 1520", 
               "North Tower Rebuilt. 1507-1513", 
               "Choir Enclosure. 1513-1716" );


photo( "portalParts",1865, 2542,  "N", "centerRoyalPortal.png", 
       "Portal Parts", 
       "Use buttons to highlight areas.",
       royalPortalAttribution );
photoOverlays("Lintel", "Tympanum", "Jambs (narrow)", "Jambs (wide)", "Embrasures", "Archivolts", "A column statue", 
              "A voussoir", "Capitals"  );


photo( "potentianModesta", 2000, 1333, "T", "potentianModesta.jpg",  
      "Northwest Corner of North Porch | Chartres Cathedral",
      "Saint Potentian and Saint  Modesta are the rightmost statues.",
      "Andreas F. Borchert  Source: https://commons.wikimedia.org/wiki/File:Chartres_Cathedral_North_Porch_NW_2007_08_31.jpg" );



photo( "puitsDeSaintsForts", 2000, 2396, "C", "puitsDeSaintsForts", 
       "Puits des Saints-Forts", 
       "An ancient well below the cathedral.",
       "© Guillaume Piolle / CC BY 3.0  Source: https://commons.wikimedia.org/w/index.php?curid=5918877");


photo( "QkImportance", 1536, 1024, "N", "QkImportance", "", "",
       gary + " Created with chatGPT 15-June-2026." );

photo( "QkHistory", 1536, 1024, "N", "QkHistory", "", "",
       gary + " Created with chatGPT 15-June-2026." );


photo( "QkTour", 1536, 1024, "N", "QkTour", "", "",
       gary + " Created with chatGPT 15-June-2026." );


// R     R     R     R     R     R     R     R     R     R     R     R     R     R     R     R


photo( "reims1914", 1193, 851, "TL", "reims1914.jpg", 
       "Nave of Reims Cathedral after Bombing and Fire of 1914",  
       "The loss of the  stained glass shocked all of France.",
       `Source: gallica.bnf.fr / BnF (https://gallica.bnf.fr/ark:/12148/btv1b9045186t/f1.item#)<br>
        Permission to use: https://gallica.bnf.fr/accueil/fr/html/conditions-dutilisation-de-gallica` );

photo( "reimsProtest", 515, 700, "T", "reimsProtest.jpg", 
       "Poster Calling for a National Demonstration to Protest the Destruction at Reims and Support Victory | Printer: N.R. Money, 1919", 
       "",
       "Printer: N.R. Money, Paris.  (Now in the public domain.)");


photo( "restoration2", 1437, 806, "R", "restoration2.jpg",
       "An Artisan from Claire Babet Vitraux Working on a Stained-Glass Window from Chartres Cathedral | 2015", 
       "",
       craig);

photo( "restrooms", 2000, 837, "N", "restrooms.jpg", 
       "Restrooms Near Chartres Cathedral", 
       "There are no restrooms in the cathedral.",
       "Google Earth.  Screen capture and annotations by ggHendrix. " + google);

photo( "restore", 2000, 1512, "BR", "restore", "Restoration of a Window", "Supported by  American Friends of Chartres", 
       "American Friends of Chartres.  Source: https://friendsofchartres.org/conservation/");

photo( "resurrectionOfDead", 1003, 969, "C", "resurrectionOfDead.jpg",
       `The Resurrection of the Dead |  West rose window, Chartres Cathedral`,
       `A dead man, restored to life,  leaving his sarcophagus with the help of an angel.`,
       CIV + " Reference: 5e8bf7ddae308eb00809edc157342a01");



photo( "romanesqueFP", 1426, 1823, "N", "romanesqueFP.jpg", 
       "Ground Plan of Crypt", 
       `Color coded for dates of construction.`,
       `From a 1908 drawing by P. Laffolye and C. Miroux, 
        used as an illustratiion in <i>La Cathédrale de Chartres</i> by Rene Merlet, 1919.  
        Image translated and annotated by Gary Hendrix, 2026.` );

photo( "roofRafters", 2000, 1335, "B", "roofRafters", "Iron Roof Structure", "Installed after the fire of 1836.", gary);


photo( "rose_W122",2400, 2400, "C", "rose_W122.jpg", 
       "Rose Window of South Transept | Window 122a", 
       "",
        CIV + " Reference 3dc41a7b1c6fdbabb85e6a7272030368");


photo( "royalPortal_capitalDetail1", 2300, 1080,  "N", "royalPortal_capitalDetail1.jpg", 
       "Royal Portal Capitals Detail", 
       `At the far right of the story of Christ.  Christ washing the feet of the apostles, Christ on the road to Emmaus, 
        Supper at Emmaus, Denial of Saint Peter, Christ commanding Peter to ""feed my sheep,"" 
        Mission to the Apostles, apostles leaving on mission.`, 
       `Allan T. Kohl.  Source: https://digital.kenyon.edu/peregphotos/513/  <br>
        Source indicates that non-comercial use is permitted, referencing:   <br>
        https://rightsstatements.org/page/InC-NC/1.0/?language=en`);



photo( "royalPortal_capitals", 2000, 1263, "N", "royalPortal_capitals.jpg", 
       "Royal Portals with Capitals Highlighted", 
       "From the ceneter, the story of Mary redas to the left.  The story of Christ reads to the right.", 
       royalPortalAttribution );

photo( "royalPortals", 2496, 1460, "N", "royalPortals.jpg", 
       "Royal Portals", 
       "", 
       royalPortalAttribution );



photo( "RPortalsCenter", 2092, 1602,  "N", "RPCenter_PiolleC", 
       "Sculpture above the Central Portal of the West Fasade", 
       "Christ sets as Judge of the Last Judgment, surrounded by the four beasts – the eagle, the winged lion, the winged ox, and the winged man.",
       `Guillaume Piolle.  Source link: https://en.m.wikipedia.org/wiki/File:Chartres_-_portail_royal,_tympan_central.jpg`);
photoOverlays("Tympanum with Christ in  Majesty", "Winged Lion for Mark", "Eagle for John", "Winged man for Matthew", "Winged Ox for Luke",
              "Twelve apostles", "Prophets Enoch and Elijah", "Angels", "The 24 Elders");


photo( "RPortalsCenterSimple", 2092, 1602,  "N", "RPCenter_PiolleC", 
       "Sculpture above the Central Portal of the West Fasade", 
       "Christ is shown in the center, surrounded by a <ref->mandorla</ref-> representing His glory.",
       `Guillaume Piolle.  Source link: https://en.m.wikipedia.org/wiki/File:Chartres_-_portail_royal,_tympan_central.jpg`);



photo( "RPortalsLeft", 2000, 3000, "T", "RPLeft.png",     
       "Left Portal of the West Façade", 
       "",   
       attributionRPLeft );

photo( "RPortalsLeft_top", 1563, 1185, "N", "RPLeft_top.png", 
       "Sculpture above the Left Portal of the West Façade", 
       "", 
       attributionRPLeft );
photoOverlays("Ascension of Christ into Heaven", "Angels with trumpets", "Apostles", "The hand of God the Father",
              "Zodiac & Labors of Months");



photo( "RPortalsRight", 4000, 5631, "T", "RPRight.png",     
       "Right Portal of West Fasade",  
       "",   
       attributionRPRight );

photo( "RPortalsRight_top", 2994, 2512, "N", "RPRight_top.png", 
       "Sculpture above the Right Portal of the West Façade", 
       "", 
       attributionRPRight );
photoOverlays("Throne of Wisdom: Mary with infant Christ",  "Annuciation", "Visitation", "Nativity", "Angel with shepherds", 
              "Presentation of Christ in the Temple", "Seven liberal arts");


photo( "rusDollChurch", 1204, 901, "BL", "rusDollChurch", 
       "A Series of Buildings, Like Russian Dolls", 
       "", 
       gary);



// S     S     S     S     S     S     S     S     S     S     S     S     S     S     S     S

photo( "samaritain", 2158, 2048, "C", "samaritain.jpg", 
       "Parable of the Good Samaritan | Detail, window 44, Chartres Cathedral", 
       "",
       "MOSSOT.  Source: https://commons.wikimedia.org/wiki/File:Chartres_-_Vitrail_de_la_Parabole_du_bon_samaritain-2.jpg");

photo( "sanctaCamisa", 1071, 1603, "L", "sanctaCamisa.jpg", 
       "The <i>Sancta Camisa</i> – The Relic of the Virgin Mary's Garment", 
       "One of two surviving fragments of the garment.", 
       gary)


photo( "Savinian_Potentian", 477, 478, "TR", "Savinian_Potentian.jpg", 
       "Wall painting of Saints Savinian and Potentian (?) | 14<sup>th</sup> century", 
       `Detail of a 14<sup>th</sup>-century wall painting in the chapter house, possibly representing Saints Savinian and Potentian, 
        early Christian missionaries and Bishops of Sens.  These leaders may have sent Altin and Edoald to found a church at Chartres.`,
       ellen );


photo( "savinianChrist", 361, 472, "BR", "savinianChrist.jpg",
       "Christ Blesses Savinian and Potentian | Detail, window 17",
       "Christ blesses Savinian and Potentian as Saint Peter stands behind, gesturing for them to go forth as missionaries to Gaul.",
       PaintonCowen + "Source: https://therosewindow.com/pilot/Chartres/w17-4.htm");



photo( "SEView", 2000, 1526, "T", "SEView.jpg", 
       "View of Chartres Cathedral from the South East",
       "",
       "Olvr. Source: https://commons.wikimedia.org/wiki/File:Notre_Dame_de_Chartres.jpg" );


photo( "silvesterBConstantine", 570, 551, "C", "silvesterBConstantine.jpg", 
       "Saint Sylvester Baptizes Constantine | Detail, window 8", 
       "Saint Sylvester, wearing the papal tiara, baptizes the Emperor Constantine the Great. ",  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w08-24.htm");



photo( "sMartinCloak", 570, 437, "TR", "sMartinCloak.jpg", 
       "Saint Martin Divides his Cloak with a Beggar | Detail, window 20", 
       "",  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w20-5.htm");

photo( "sMartinLeper", 650, 487, "T", "sMartinLeper.jpg", 
       "Saint Martin Kisses a Leper | Detail, window 20", 
       "",  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w20-28.htm");

photo( "sMartinWnd", 405, 1440, "N", "sMartinWnd.jpg", 
       "Window 20, Life of Saint Martin", 
       "",  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w20-whole.htm");


photo( "sNickCoins", 570, 477, "C", "sNickCoins.jpg", 
       "Saint Nicholas Rescues Three Girls | Detail, window 14", 
       "",  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w14-8.htm");


photo( "snow", 730, 484, "TL", "Arch.-Dep.-Eure-et-Loir-83-W-711-frad028_83w0711_ext_03.jpg",
       "Snow inside Chartres Cathedral",
       `Photo from 1945.  Stained glass was removed in 1939, and the window openings were covered with wood. 
        The wood coverings deteriorated over time and were broken by a storm in January 1945.`,
       ` Arch. dép. d’Eure-et-Loir, 83 W 711, intérieur de la cathédrale Notre-Dame de Chartres sous la neige 
        <br>Source: https://archives28.fr/ateliers-culturels-et-educatifs/dossiers-thematiques/histoire-de-la-cathedrale-de-chartres-a-travers-les-archives/xixe-et-xxe-siecles/vues-interieures-de-la-cathedrale-sous-la-neige
        <br>Source2: https://www.cathedrale-chartres.org/en/mediasrc/interior-views-of-the-chartres-cathedral-under-the-snow/
        <br>Image: https://archives28.fr/image/467701/134500?size=!2000,2000&region=full&format=jpg&crop=centre&realWidth=700&realHeight=431`);


photo( "solomonOverJeroboam",  570,  1953,  "C",  "solomonOverJeroboam.jpg",
       `Solomon over  Jeroboam | Detail.  window 121-E, Chartres Cathedral`,
       `Solomon, top, tramples over Jeroboam who kneels before golden idols. Here the idols appear to be horses, but they are calves in 1 Kings 12:26.`,
       CIV + "<br>Vitrail 121-E | 121-E.jpg<br>Reference: d8d1e27ba563da7f9e99f1a32463d75b");


photo( "southFacade", 1980, 2558, "B", "southFacade.jpg", 
       "South Façade of Chartres Cathedral",
       "", 
       "Ludvig14.  Source: https://commons.wikimedia.org/wiki/File:Chartres_Notre-Dame_018_3107.jpg");


photo( "southPortals", 4121, 2333, "B", "southPortals.jpg", 
       "South Portals of Chartres Cathedral",
       "", 
       "Gzen92. Source: https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame_-_portails_(Chartres).jpg");

photo( "southPortalsCenter", 1371, 2049, "B", "southPortalsCenter.jpg", 
       "Central Portal of South Façade, Chartres Cathedral ",
       "", 
       "Gzen92. Source: https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame_-_portails_(Chartres).jpg");

photo( "southPortalsCenterTrumeau", 1136, 392,  "T", "southPortalsCenterTrumeau.jpg", "Door Detail of Central Portal of Chartres Cathedral's South Façade",
       "Christ center, with apostles.", 
       "Gzen92. Source: https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame_-_portails_(Chartres).jpg");

photo( "southPortalsCenterTympanum", 2007, 1784,  "C", 
       "southPortalsCenterTympanum.jpg", 
       "Tympanum and Lintel of Central Portal, South Façade,  Chartres Cathedral",
       `Tympanum depicts the Last Judgment.  In the lintel below, the just on Christ's right move toward heaven
        while the lost on his left move toward hell.`, 
       "Zairon. Source: https://commons.wikimedia.org/wiki/File:Chartres_Cath%C3%A9drale_Notre-Dame_de_Chartres_S%C3%BCdportal_Tympanon_2.jpg");
photoOverlays("Christ", "Mary", "Saint John", "Angel with spear that pierced Christ's side", "Angel with whipping post and scourge", "Saint Michael");


photo( "southPortalsLeftTriptych", 2328, 1239, "T", "southPortalsLeftTriptych.png", 
       "Left Portal of South Façade, Chartres Cathedral",
       "The left portal of the south façade is shown in the center, with details of the column statues shown at left and right.", 
       `Photomontage composed by ggHendrix.<br>
        CENTER PHOTO<br>${columbia("Stephen Murray", "https://mcid.mcah.columbia.edu/image/1107_00329")}<br>
        FLANK PHOTOS<br>
        from Seudo, now in the public domain.<br> 
        Sources: https://commons.wikimedia.org/wiki/File:Chartres_-_south_porch_-_left_bay_-_right_part.jpg<br>
             and https://commons.wikimedia.org/wiki/File:Chartres_-_south_porch_-_left_bay_-_Left_Part.jpg`);

photo( "southPortalsLeftTympanum", 1174, 972, "T", "southPortalsLeftTympanum.png", 
       "Tympanum and Lintel of Left Portal, South Façade, Chartres Cathedral",
       "The stoning of Saint Stephen",
       `Fab5669.  Source: https://commons.wikimedia.org/wiki/File:Chartres_-_cath%C3%A9drale,_transept_sud_(17).jpg`);
photoOverlays( "Saint Stephen sees<br>Christ in a vision", "Saint Stephen<br>executed by stoning", "Saint Stephen");


photo( "southPortalsRightTriptych", 3192, 1676, "T", "southPortalsRightTriptych.png", 
       "Right Portal of South Façade, Chartres Cathedral",
       "The right portal of the south façade is shown in the center, with details of the column statues shown at left and right.", 
       `Photomontage composed by ggHendrix. 
        CENTER PHOTO from Seudo. Public domain. Source: https://commons.wikimedia.org/wiki/File:Chartres_-_south_portal_-_right_bay.jpg
        FLANK PHOTOS from Seudo, now in the public domain.  
        Sources: https://commons.wikimedia.org/wiki/File:Chartres_-_south_portal_-_right_bay_-_right_part.jpg
             and https://commons.wikimedia.org/wiki/File:Chartres_-_south_portal_-_right_bay_-_left_part.jpg`);


photo( "southPortalsRightTympanum", 725, 578, "T", "southPortalsRightTympanum.png", 
       "Tympanum and Lintel of Right Portal, South Façade, Chartres Cathedral ",
       "Acts of Saint Martin and Saint Nicholas",
       `Seudo.  Public domain. Source: https://commons.wikimedia.org/wiki/File:Chartres_-_south_portal_-_right_bay_-_tympan.jpg`);
photoOverlays( "Saint Martin's story", "Saint Nicholas's story", "Christ blessing from above");


photo( "southRoseAndLancets", 2000, 3066, "T", "southRoseAndLancets.jpg", 
       "South Rose Window and Lancets | Chartres Cathedral",
       "",
       `Photo by PtrQs, CC BY-SA 3.0 <https://creativecommons.org/licenses/by-sa/3.0>, via Wikimedia Commons.  
        Source: https://commons.wikimedia.org/wiki/File:Chartres_RosetteSued_122_DSC08269.jpg`); 

photo( "southRoseElder", 466, 465, "N",  "southRoseElder.png",
       "One of the Twenty-Four Elders | Detail, south rose window, Chartres Cathedral",
       "",
       CIV + " Reference: faba5e89c7ebd32e204cfc61a5162feb");

photo( "southRoseLion", 388, 388, "N", "southRoseLion.png", 
        `The Winged Lion, One of the Four Beasts of the Apocalypse | Detail, south rose window, Chartres Cathedral`,
        `<i>And the first living creature was like a lion: ...</i> -Rev 4:7.
         The winged lion is also the symbol of Saint Mark.`,
        CIV + "  Reference: ec8ea0c4100c6469ac8e54142f6e6066");

photo( "southRoseMary", 1176, 2000, "T", "southRoseMary.jpg",
       "The Virgin Mary with the Christ Child",
       "Central lancet, south wall of transept, Chartres Cathedral.",
       CIV + "  Reference: 8c96e8edcf9ca8036d6b569ae10c6bd1");

photo( "sPierre_1", 2560, 1363, "N", "sPierre_1.jpg",
       "Church of Saint Pierre, Chartres, France",
       `Note the pourch tower at the right (west) end of the building.
        This was once the church of the Abbey of Saint-Père-en-Vallée, a Benedictine monastery.`,
       'Chabe01. Source: https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Pierre_-_Chartres_(FR28)_-_2021-03-14_-_8.jpg');


photo( "sRemiClovis", 650, 517, "C", "sRemiClovis.jpg", 
       "Saint Remi Baptizes Clovis I | Detail, window 12", 
       `Remi was bishop of Reims.  Clovis I (ca. 466-511) was the first Christian king of the Franks, 
        and the first to unite all the Frankish tribes.`,  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w12-17.htm");


photo( "sunset", 3648, 2736, "C", "sunset.jpg", "Sunset on Chartres Cathedral",
       "", "Ireneed.  Source: https://commons.wikimedia.org/wiki/File:Cath_de_Chartres_coucher_de_soleil.JPG")



//  T     T     T     T     T     T     T     T     T     T     T     T     T


photo( "theJust",   630, 430,    "R",    "theJust.jpg",   
       "The Just, Waiting in Line to Enter Heaven | Detail, lintel of the central portal, south façade, Chartres Cathedral",
       "", 
       `Photo by Eusebius (Guillaume Piolle), © Guillaume Piolle / CC BY 3.0.
        Source: https://commons.wikimedia.org/wiki/File:Chartres_-_portail_sud_-_tympan.jpg`);

photo( "thomas_W23", 580, 694, "T", "thomas_W23.jpg", 
       "Saint Thomas Inspects Christ's Wounds | Detail, window 23, Life of Saint Thomas",
       "",
       CIV + "  Reference <u>Médaillon 23-A-1 | 1</u>  5addb499a1ac8585eba8528012e474ab");

photo( "throneOW_westRight", 568, 740, "C", "throneOW_westRight.png", 
       "Virgin Mary holding the Christ Child | Detail, right portal of west façade", 
       "This image is called the <i>Throne of Wisdom</i>",  
       attributionRPRight );

photo(  "thurible", 388, 388, "R", "thurible.jpg",
        "Angel with Thurible | Detail, south rose window",
        "",
        CIV + " Reference: c97bcc08cea766fc71af4d6828ac7bc5");


photo( "treasury", 1500, 1125, "T", "treasury.jpg",  
       "Treasury of Chartres Cathedral", 
       "Interior of the Saint Piat Chapel",
       craig);


photo( "treeJesse", 1000, 2953, "N", "treeJesse.jpg", 
       "The Tree of Jesse | north lancet of west façade, Chartres Cathedral",
       "",
       CIV + " Reference: [ Médaillon 122-A-4 | 4 ]  da04fe2b5566fb48edb9a4b818056bb9");

photo( "treeJesse_Solomon", 1687, 800, "T", "solomon_w49.jpg", 
       "Use of <i>Chartres-Blue</i> Glass | Detail, The Tree of Jesse, north lancet of west façade, Chartres Cathedral",
       "",
       CIV + " Reference: [ Médaillon 122-A-4 | 4 ]  da04fe2b5566fb48edb9a4b818056bb9");

photo( "tunicBadge", 640, 529, "N", "tunicBadge.jpg", 
       "A Pilgrim Badge with Tunic Image",
       `This pilgrim’s souvenir is imprinted on the back with 
        <i style="font-size:80%">‘CETTE STE CHEMISETTE BENITE A CHARTRES A TOUCHE LE PRECIEUX VETEMENT DE LA STE VIERGE’</i> 
        (‘this holy tunic blessed at Chartres has touched the precious clothing of the Virgin Mary’).`,
       `Pitt Rivers Museum.  Item 1985.52.2302. University of Oxford. https://www.prm.ox.ac.uk/ <br>
        Source: https://web.prm.ox.ac.uk/amulets/index.php/miracles-amulet8/index.html <br>
        Licence: https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/`);

photoReuse( "tympanum", "portalParts", "Tympanum of a Portal", "The tympanum is the highlighted area.", "Tympanum");



// U     U     U     U     U     U     U     U     U     U     U     U     U     U     U

photo( "undergroundChapel", 2000, 1500, "R", "undergroundChapel",  
       "The Chapel of Notre-Dame sous Terre", 
       "This subterranean chapel, once used by pilgrims, now holds a replica of a statue known as a black Madonna.",
       "Le Passant.  Source: https://commons.wikimedia.org/w/index.php?curid=156664594");



// V    V    V    V    V    V    V    V    V    V    V    V    V    V    V    V    V    V


photo( "vaults", 2000, 1329, "C", "vaults.jpg", 
       "Rib Vaulting at Chartres Cathedral", 
       `The west wall is to the right, the choir to the left. Note the pointed arches in lower portion of photo. 
        The ribs of the vaults are pointed arches also.` ,
       "MMensler.  Source: https://commons.wikimedia.org/wiki/File:Chartres_-_Cath%C3%A9drale_(2012.03)_03.jpg");

photo( "vaults2", 955, 1754, "T", "vaults2.jpg", 
       "The High Valts of Chartres Cathedral", 
       "Looking east from the narthex toward the altar.",
       "Ludvig14.  Source: https://commons.wikimedia.org/wiki/File:Chartres_Notre-Dame_Interior_018_2856.jpg" );


photo( "vendomeLouis", 377, 700, "C", "vendomeLouis.jpg", 
       `Louis de Bourbon and Wife with Saint Louis Watching the Coronation of the Virgin Mary |
        Detail, window 40, Vendôme Chapel, Chartres Cathedral`,
       "",
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w40-C2.htm");


photo( "vendomeMary", 642, 547, "TL", "vendomeMary.jpg", 
       "Coronation of the Virgin Mary | Detail, window 40, Vendôme Chapel, Chartres Cathedral",
       "",
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w40-B3.htm");

photo( "visitationW100", 737, 779, "T", "visitationW100.jpg", 
       "The Visitation | Detail, window 100",
       "Mary visits Elizabeth to share the news that she will give birth to Jesus.",
       CIV + "Reference: 9739153067f08f9b45a04d91426a0554");


photoReuse( "voussoir", "portalParts", "A Voussoir Used in an Archivolt of a Portal", "One of the many voussoir stones is highlighted.", "A voussoir");





// W     W     W     W     W     W     W     W     W     W     W     W     W     W     W     W     W     W     W     W




photo( "w0fishing", 2000, 690, "T", "w0fishing.jpg", 
       "Miraculous Draft of Fishes | Detail, window 0, Story of the Apostles", 
       "",  
       "Micheletb.  Public Domain. Source= https://commons.wikimedia.org/wiki/File:Vitrail_Chartres-000-ii.JPG");

photo( "w0gethsemane", 1004, 544, "T", "w0gethsemane.jpg", 
       "Gethsemane | Detail, window 0, Story of the Apostles", 
       "Left: Christ prays as apostles sleep. Center: Arrest of Christ.",  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w0-28.htm and ...w0-29");

photo( "w0supper", 570, 451, "T", "w0supper.jpg", 
       "The Last Supper | Detail, window 0, Story of the Apostles", 
       "",  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w0-26.htm");


photo( "w0top", 570, 474, "T", "w0top.jpg", 
       "Christ Blessing | Detail, window 0, Story of the Apostles", 
       "At the very top of the Window", 
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w0-34.htm");


photo( "w0topRow", 1315, 430, "T", "w0topRow.jpg", 
       "Resurrection, Ascension, and Pentecost | Detail, window 0, Story of the Apostles", 
       `Top Row of Apostles Window.  Left: risen Christ appears to the apostles. Center: Ascension. 
        Right: Pentecost – Note tongues of fire descending on the heads of the apostles.`,  
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w0-31.htm and ...w0-32 ...w0-33");

photo( "w106", 1282, 6500, "N", "w106.jpg",
       "Secenes from the Life of John the Baptist | window 106, c. 1230",
       `Top square: John baptizes Jesus in the Jordan.  Above, a dove descends from Heaven.
        Center square:  John holding the symbol of the resurrected Christ, the Lamb of God.
        Lower Square: The annunciation of John's coming birth to his father, Zacharias.
        Bottom: Donors, the bankers and money changers.`,
       CIV + " Reference: Vitrail 106-A,  9e3ccf7319ac9a65532b549c50261cdb");
       

photo( "w26annunciation", 570, 555, "T", "w26annunciation.jpg", 
       "The <ref->Annunciation</ref-> | Detail, window 26, 14<sup>th</sup> century", 
       "", 
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w26b-whole-w.htm");

photo("w43", 1000, 3182, "N", "w43.jpg", 
      "The Life of Saint Eustace | Window 43", 
      "Note the extensive use of green glass.",
       CIV + "  Reference 4587d3383e3dac28b3b99f075bed4efa");


photo("w7compostela", 1354,1382, "N", "w7compostela.jpg", 
      "Charlemagne, the Relics of Saint James, and Compostela | Detail, window 7", 
      "",
      CIV + " Vitrail 7-A  Referance: 6bbaa4dad57a80b2e306aeecf6e1016e");
photoOverlays("Saint James appears to Charlemagne", "The Milky Way will guide", "Charlemagne travels to Spain",
               "Charlemagne prays before the battle at Pamplona", "Siege of Pamplona", "Charlemagne has a church built")



photo("charle_w7", 600, 600, "C", "charle_w7.jpg", 
      `Charlemagne Receives Relics, including the <i>Sancta Camisa</i> of the Virgin | Detail, window 7`, 
      `The <i><ref->Sancta Camisa</ref-></i> is draped over cases filled with other relics`,
       PaintonCowen + "Source= https://therosewindow.com/pilot/Chartres/w7-6.htm");


photo( "westElevationW", 841, 1962, "N", "westElevationW.png",
       "West Front", 
       "Use buttons to highlight areas.",
       "Public Domain.  Source link: https://ohiostate.pressbooks.pub/exploringarchitectureandlandscape/chapter/chartres-cathedral/" );
photoOverlays("North Tower", "South Tower", "Lancet Winndows", "Rose Window", "Gallery of Kings", "Royal Portals", "Parts Predating the Great Fire");


photo( "westElevRoman", 841, 731, "N", "westElevRoman.jpg", 
       "Surviving Parts of Romanesque Cathedral", 
       "Surviving parts are highlighted.  More of the towers may have been saved than is indicated here.",
       `Public domain image highlighted and cropped by ggHendrix. 
        Source link: https://ohiostate.pressbooks.pub/exploringarchitectureandlandscape/chapter/chartres-cathedral/` );

photo( "westRose", 3531, 3047, "C", "westRose.jpg", 
       "West Rose Window with the Last Judgment",
       "Christ sits in the center of the rose. Below, the dead rise from their tombs to be judged. Above, Angels hover.",
       "Zairon. Source: https://commons.wikimedia.org/w/index.php?curid=89629519");

photo( "westRoseCenter" , 750, 641, "C", "westRoseCenter.jpg", 
       "Center of West Rose Window.",
       "Christ enthroned at the last judgment.",
       "Zairon. Source: https://commons.wikimedia.org/w/index.php?curid=89629519");

photo( "westRoseDead", 492, 421, "C", "westRoseDead.jpg", 
       "The Dead, Rising from Their Tombs", "From west rose window", "",
       "Zairon. Source: https://commons.wikimedia.org/w/index.php?curid=89629519");

photo( "workersHaul", 768, 512, "N", "workersHaul.jpg",
       "Workers Moving Stones", "",
       "Created in chatGPT on 5/19/2026 from instruction by Gary Hendrix." );


// Y     Y     Y     Y     Y     Y     Y     Y     Y     Y     Y     Y     Y     Y     Y     Y     Y

photo( "yourGuides", 768, 512, "N", "yourGuides.jpg", 
       "Your Guides", 
       "Professor Ellen M. Shortell and Dr. Gary G. Hendrix", 
       "Photos by Ellen Shortell and Susan Hendrix.  Permission for use granted to American Friends of Chartres.");

photo( "zodiac", 2000, 6740, "N", "zodiac.jpg", 
       "Signs of the Zodiac and Labors of the Months | Detail, window 28a, the Zodiac Window",
       `The lower images are donors. Then comes  Aquarius and, folloing up the right side, Pisces, Aries, Gemini,  
        Taurus, Cancer,  Leo, Virgo, Libra, Scorpio, Saggitarius, and Capricorn.  
        The Labors work up from the left: keeping warm by the fire, pruning, picking flowers, hay harvest, threshing, 
        grape harvest and wine making, gatthering acorns for pigs and butchering, and baking.
        At the very top, Christ gives his blessing to every season.`,
      CIV +" Reference: 588b4a5fb480e50b71b2ba55d57f1b2d");

//_______________________________________ keep at bottom of file _____________________________

finishPhotoReuseEntries();  // delayed until after all photos are defined.  
logResourceFileLoaded( "photos" );
log("=== Photo definitions have loaded. ===");

// _____________________________________ End of File ________________________________________________________________________________