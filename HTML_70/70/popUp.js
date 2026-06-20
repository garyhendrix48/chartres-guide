
// ================================ This code defines the pop-ups for the guide  =======================================
//
//  popUp( key, "local", title, body )
//  OR
//  popUp( key, "file",   htmlFileName, navTitle )  the file name need not include the ".html" 
//  OR
//  popUp( key, "topic", fileName ) the file name must be specified in the outline and have no .html suffix
//  OR
//  popUp( key, "external", title, externalHTML_fileName, navTitle )
//  OR
//  popUp( key, "glossary", glossaryKey )
// ======================================================================================================================

var file = "file";
var F = "file";   // a pointer to a dead=end html file.  
var L = "local";  // a short entry specified here in this file by html code.
var T = "topic";  // a pointer to a subtopic in the outline defined in outline.js
var X = "external"; // a pointer to a third-party file
var E = "eval";     // string to evaluate
var G = "glossary"; // third arg should be the glossary entry's key


// Example of using a local popUp to add its content to another page:
//      <eval->insertLocalPopup( "bags" )</eval->




function definePopups()
{

popUp( "4thCrusade", F, "4thCrusade.htnl", "4th Crusade");


popUp( "ascensionAssumption", L, "Ascension vs Assumption", 
       `<p>In ordinary English, ascension is the act of rising to a higher position, under either internal power, 
           as in a person climbing a staircase, or external power, as in riding up an elevator. In a Catholic context, 
           the Ascension refers to Christ’s return to heaven, rising from the earth by his own power. </p>
        <p>The Assumption is Mary’s rise to heaven. Lacking the power to rise on her own, she was lifted up to heaven by angels. 
           There is no mention in the Bible of Mary’s death; her Assumption was deduced by theologians. In some representations, 
           Mary’s body is lifted by angels and Christ descends to her death bed and carries her soul, which is reunited with her 
           body in heaven. This is seen at  Chartres in the lintel of the center north portal and the Glorification window (Window 42)
           in the south aisle of the nave. </p>
        <p>Theologians in Eastern and Western Christianity debated whether Mary had truly died, meaning that her soul had left 
           her body, or whether she simply “went to sleep.” The latter is reflected in the Orthodox feast of the Dormition 
           (“falling asleep”) of the Virgin. The Western visual tradition of the separation of her body and soul may have been 
           meant to affirm for the faithful the promise that at the Last Judgment their bodies would be raised from the dead, 
           made whole, and reunited with their souls. </p>
        <p>Old Testament figures Enoch and Elijah are also said to have been assumed. Genesis 5:24, Sirach 44:16 and 49:14 say 
           that Enoch was taken up to heaven, and Hebrews 11:5 adds “so that he should not see death.” 
           For Elijah, 2 Kings 2:11 states that “Elijah went up by a whirlwind into heaven.” </p>
       `);

// popUp( "bay112", F, "bay112.html", "Bay 112");

popUp( "bags",        L,  "Bags and Luggage",
       `<p>For security reasons, suitcases and large bags are not allowed in the cathedral, and there is no place to check 
           bags in the cathedral or the train station. Be sure to plan accordingly.</p>
       `);

popUp( "belleVerriere", F,  "belleVerriere", "Belle-Verrière");

popUp( "blackMadonnas", F, "blackMadonnas", "Black Madonnas");

popUp( "blancheAndPeter", F, "blancheAndPeter.html", "Blanch and Peter");

popUp( "camisaPerSe", F, "camisaPerSe.html", "Sancta Camisa");

popUp( "chapPiat", T, "chapPiat.html", "St Piat" );

popUp( "chartresBlue", F, "chartresBlue.html", "Chartres Blue");

popUp( "christInMajesty", L,  "Christ in Majesty",
       `<P>The term "Christ in Majesty" (Latin: <i>Maiestas Domini</i>) refers to images depicting Jesus as the ruler of the world, 
           sitting upon a throne or globe and often flanked by sacred figures.  In these images, Christ is 
           always shown frontally and in the center of the composition.   He is usually surrounded by a <ref->mandorla</ref->, 
           an almond-shaped aureole of light, indicating that he is a spiritual rather than physical manifestation.</p>
       `);

popUp( "cultOfCarts", F, "cult_of_carts.html", "Cult of Carts");

popUp( "duPilier", T, "duPilier.html", "Our Lady of the Pillar");

popUp( "earlyBuildings", F, "earlyBuildings.html", "Early Buildings");

popUp( "eustaceLegend",  F, "eustaceLegend", "Eustace Legend");



popUp( "hours",       L,  "Hours, Admission, and Accessibility",
       `<h2>Hours</h2>
        <p>Chartres Cathedral is normally open to the public every day of the year from 8:30 a.m. to 7:30 p.m., continuously.
           In July and August, the cathedral is open on Tuesdays, Fridays, and Saturdays until  10:00  p.m. for special evening events.</p>
        <h2>Admission and Tickets</h2>
                 <p>General admission is free, but circulation through the cathedral is restricted during services. 
                    Check the calendar <a href="https://www.cathedrale-chartres.org/agenda">here</a>
                    to find the best times to visit without being restricted by services or other events.</p>
                 <p>You may buy tickets to climb the north <b>tower</b> or take an expertly guided tour of the <b>crypt</b>. Tickets may be purchased
                    in the gift shop, to your left as you enter the main door of the west façade, or online 
                    <a href="https://tickets.monuments-nationaux.fr/fr-FR/familles?site=2129763597840400608">here</a>.
                    <b>Video guides</b> can also be rented in the gift shop.</p>
                 <p>A <b>visit to the crypt</b>, which contains the oldest parts of the cathedral and the path that medieval pilgrims followed,  
                    is highly recommended, but available by guided tour only.</p>
        <h2>Accessibility</h2>
                 <p>The main floor of the cathedral is accessible to those with limited mobility. There is a ramp at the entrance 
                    through the Royal Portals on the west side of the church. The main floor, including nave, choir, transepts, and
                    side aisles, is easily visited by wheelchair.  Unfortunately, the crypt and tower can only be accessed by stairs.</p>
        <h2>Animals</h2>
                 <p>Animals are not allowed, with the exception of guide dogs for those with impaired vision.</p>
       `);


popUp( "liturgicalEast", L, "Orientation and Liturgical East",
       `<p>In the earliest days of Christianity, Christians gathered in homes, which were randomly oriented.  When dedicated buildings were 
           later constructed as places of worship, at first little thought was given to their orientation,
           but by the 4<sup>th</sup> century it became 
           customary to build churches on an east-west axis.  By 380, this had become a rule in Eastern Christianity.  
           An east-west orientation was never officially required in Western Christianity, but was nevertheless considered the ideal.</p>
        <p>The primary reasons for preferring an east-west orientation include the fact that it follows the course of the sun, 
           considered since ancient times and in many traditions as the path of life from birth to death. 
           It also provides the best morning light in the area of the altar and, according to Matthew 24:27, Christ's second coming
           will be from the east, meaning that worshipers facing the east will be ready to greet him. Christians are traditionally 
           buried with their feet to the east for a similar reason, so that they may easily rise to meet Christ.</p>
         <p>The very word "orientation" comes from the Latin word <i>oriens</i>, which means east. We see other variations of the term 
            in the noun <i>orient</i> and adjective <i>oriental</i>. In the strictest sense of the word, to be oriented is to face the east, 
            or to know what counts as east.</p>
       `);


popUp( "photography", L,  "Photography", 
       `<p><b>Photography</b> is allowed, but <b>DO NOT USE A FLASH</b>. Not only does strong light harm the interior 
           surfaces and disturb others, your flash will not improve your photograph. 
           The luminous effect of stained glass is created by light passing through the windows from the outside. 
           Strong interior light, like a flash, negates the effect, and will give you a dull image.</p>
       `);

popUp( "restrooms",   L,  "Restrooms",
       `<p>There are no restrooms in the cathedral. Pay toilets are located on rue de Bethlehem, just on the left
           as you exit the cathedral from the west façade. Other public pay toilets are located at the intersection of rue Georges Fessard 
           and rue Charles Brune near the bus drop-off point.  Cafes just south of the cathedral provide free restrooms for their customers.</p>
        <photo- width="100%">restrooms</photo->
       `);

popUp( "etiquette",   L,  "Etiquette",
       `<p>Chartres Cathedral is a place of worship and prayer, as well as an important historic monument. 
           Please be considerate of other visitors and worshipers and respect the majesty of this place. </p>
        <p>Some visitors cross themselves with holy water and bow on entering the church. If you are not Catholic, 
           you need not engage in these activities.</p>
        <p><b>Dress</b> modestly and appropriately. Men should remove their hats, including baseball caps, unless 
           required by their own religious traditions. Head covering for women is optional.</p>
        <p>Avoid noise. Use your quiet voice. Turn off the ringer on your <b>cell phone</b>. 
           If you need to make or take a call, please step outside.</p>
        <p>Leave snacks, drinks, and gum for later. Eating and drinking are not allowed inside the cathedral.</p>
       `);


popUp( "faithWorks", L, "Regarding Faith and Works",
       `<p>Since the very beginnings of Christianity, there has been a debate among Christians as to whether faith alone 
           in Jesus is sufficient to reach Heaven, and, conversely, whether good works could improve a person’s chances of 
           salvation.</p>
        <p>In Acts 16, St. Paul is asked, "… what must I do to be saved?" Paul replies, "Believe in the Lord Jesus, 
           and you will be saved…"&nbsp; Again, in his letter to the Church in Rome (Romans 10:9), Paul says, 
           "If you confess with your lips that Jesus is Lord and believe in your heart that God raised him from the dead, 
           you will be saved." But St. James reasons (in James 2:17), "…faith by itself, if it has no works, is dead."</p>
        <p>During the Middle Ages, the relationship between faith and good works was the subject of debate among theologians, 
           but its practical effect was minimal. Around the time that Chartres Cathedral was built, some religious orders 
           emphasized charitable works for their members. The Church also emphasized the need for the wealthy to give to 
           the Church, in exchange for which the clergy would pray for their souls. We see Christ’s words in Mark 10:25, 
           “It is easier for a camel to pass through the eye of a needle than for a rich man to enter the kingdom of my father,”  
           frequently repeated, both in words and in images that drive the point home. Care of the vulnerable – the poor, widows, 
           and orphans in particular – was considered an essential duty of both the nobility and the clergy.</p>
        <p>The debate became much more important in the 16<sup>th</sup> century when leaders of the Protestant Reformation 
           denied the importance of good works and argued that faith alone would bring salvation. Today, some Protestant sects
           believe that if one has faith one will naturally do good works, while others preach that one can only be saved by 
           faith, and nothing else one does will help.</p>
        <p>Catholics generally see salvation as a life-long process, rooted in faith, and accompanied by good deeds,
           including participation in the rituals of the Church.</p>`);



popUp( "fires", F, "fires.html", "Fires");

popUp( "foundations", F, "foundations", "Foundations")

popUp( "Fulbert", G, "Fulbert of Chartres");


popUp( "gervase", F, "gervase.html", "Fire by Gervase");

popUp( "gothic",  T, "gothic")


popUp( "gothicArchitecture",  F, "gothicArchitecture.html", "Gothic Architecture")

popUp( "griffith", T, "griffith");

popUp( "griffithByCreamer", X, "Colonel Welborn Griffith, Jr.", 
      "https://friendsofchartres.org/how-colonel-welborn-griffith-saved-chartres-cathedral/", "Griffith by Creamer");

popUp( "griffithByAubrey",  X, "Colonel Welborn Griffith, Jr.", 
       "https://friendsofchartres.org/colonel-welborn-griffith/", "Griffith by Aubrey");


popUp( "guide_atTop", L, "First Page",
       `<p>You are backing up from the very first page of the guide.
        <p>Clicking the left-arrow icon again will take you to the last page of the guide.</p>
       `);

popUp( "guide_endAll", L, "Last Page",
       `<p>You have reached the last page of the guide.</p>
        <p>Click the right-arrow icon again to restart at the beginning.</p>
       `);

popUp( "guide_transBack", E, "Backing out of Section", "guide_transBack()", "Section Backout" );

popUp( "guide_transForward", E, "Entering New Section", "guide_transForward()", "New Section" );

popUp( "guide_XRoute", L, "Turn Off Walking Instructions?",
       `   <div style="float:right; margin:0px" ><br>
              <button onclick="javascript:setLookParam( 'showRouteInfo', false);history.back()">Yes</button><br><br><br>
              <button onclick="javascript:history.back()">No</button>
           </div>
       <p>Do you want to turn off the yellow boxes that provide information about how to walk from one point of interest to another?</p>
       `);

popUp( "hospitallerStory", F, "hospitallerStory.html", "Hospitaller");


popUp( "infancy", G, "Infancy of Christ");

popUp( "instrumentsPassion", G, "Instruments of the Passion");

popUp( "labors", G, "Labors of the Months");

popUp( "legends", F, "legends.html", "Legends");

popUp( "legendsDruids", F, "legends.html#druids", "Druid Legends");

popUp( "liberalArts", G, "Liberal Arts" );

popUp( "lifeOfChristWin", F, "lifeOfChristWin.html", "Life-of-Christ Window");

//popUp( "lightShowExternal",   F,  "lightShowExternal.html", "Light Show");
popUp( "lightShowExternal", X, "Light Show External Link", 
        "https://francetravelplanner.com/go/chartres/see/chartres-en-lumieres.html", "Light Show");
//  https://www.chartresenlumieres.com/en/




popUp( "lightShowInternal", T, "lightShowInternal");

popUp( "Lubin", G, "St. Lubin" );


popUp( "makingGlass", F, "makingGlass.html", "Making Glass");

popUp( "maryWindow", F, "maryWindow.html", "Life-of-Mary Window");

popUp( "marysRole",  F, "marysRole.html", "Role of Mary");

popUp( "menu",       F, "menu.html", "Menu of Major Pages");


popUp( "merovingian", G, "Merovingian Kings");

popUp( "MiraclesWindow", T, "w38")


popUp( "modesta", G, "Saint  Modesta" );

popUp( "musicAttributions", T, "musicAttributions.html" );


popUp( "ND_sousTerre", F, "ND_sousTerre.html", "Notre-Dame sous Terre" );


popUp( "northTransept", T, "northTransept.html" );


popUp( "oldLancets", L, "The Cathedral's Oldest Lancet Windows",
       `<p>The lancet windows of the west wall, below the great rose, date to about 1150, 
           and with the <ref- key="belleVerriere">Belle-Verrière</ref-> in the choir from about 1130, are the oldest in the 
           cathedral, having survived the fire of 1194 that destroyed the previous building.</p>
        <p>The lancet windows in this wall are all of different dimensions. 
           The center window is obviously larger, but notice that the window on the left is narrower than the one on the right 
           and lacks a border. These windows remain in their original places in what was once the upper story of the west wall 
           of the Romanesque cathedral. Their different heights reflect the pitch of the earlier roof line. The rose window was 
           added above these lancets when the Gothic cathedral was built, significantly raising the height of the building. 
           It is also slightly off center, a subtle adjustment to align with the lancets below, and  draw our attention away 
           from the differences between the windows.</p>
         <p>We do not know exactly how the interior space behind this wall was divided. It is clear that there was a platform 
            below these windows, but whether it supported one continuous space or was divided is unknown. 
            The size and placement of the lancets may reflect the configuration of that space. </p>
        <p>Here is a quick summary of the content of these windows:</p>
        <div style="margin-left:1em"> 
        <b>Tree of Jesse:</b>
           The window at the right depicts the Tree of Jesse, a common theme that shows Christ's lineage through his mother Mary and her
           paternal ancestors. Jesse, the father of King David, lies at the bottom of the window, with the tree growing from his side. 
           On the branches, moving upward, are three kings of Israel, representing all the kings who descended from him, followed by 
           the Virgin Mary and, at the top, Christ.  
           <ref- key="treeOfJesseWin">Details</ref->
           <br><br>
           <b>The Life of Christ:</b>
           The central window, topped with an image of Mary seated on a throne in Heaven with the Christ child on her lap, recounts the 
           story of Jesus from his childhood through his entry into Jerusalem. Subsequent events are depicted in the next window. 
           <ref- key="lifeOfChristWin">Details</ref->
           <br><br>
           <b>The Passion of Christ:</b>
           The left window is devoted to the <ref->Passion</ref-> story, which includes Christ's death and resurrection.  
           <ref- key="passionWin">Details</ref->.
           </div>
      <br><br><photo- width="100%">glasswestwallinterior_lancets</photo->` );

popUp( "passionWin", F, "passionWin.httml", "Passion Window");




popUp( "quickImportance", T, "quickImportance.html", "Quick Overview");
popUp( "quickHistory",    T, "quickHistory.html",    "Quick History" );
popUp( "quickTour",       T, "quickTour.html",       "Quick Tour"    );


popUp( "royalPortalsCapFrieze", F, "royalPortalsCapFrieze", "RP Capital Frieze" );
popUp( "royalPortalsCenter",    F, "royalPortalsCenter",    "Royal Portal Center"  );
popUp( "royalPortalsLeft",      F, "royalPortalsLeft",      "Royal Portal Left" );
popUp( "royalPortalsRight",     F, "royalPortalsRight",     "Royal Portl Right" );

popUp( "sancta camisa", F, "camisaPerSe.html", "Sancta Camisa");

popUp( "settings", T, "settings.html", "Settings");

popUp( "slideShow", F, "slideShow.html", "Slide Show Full Screen");

popUp( "slideShowPre", T, "shideShowPre.html", "Slide Show");

popUp( "stoneFire", F, "stoneFire", "Stone Building Fires" );

popUp( "stPere", L, "The Church of Saint-Pierre in Chartres",
       `<p>The Church of Saint-Pierre (formerly the Abbey Church of Saint-Père), located 0.6 kilometers southeast of Chartres Cathedral,
        is only an 8-minute walk away. 
        The nave of  the church was built around 1200, contemporary with Gothic Chartres, while  the upper story of its choir
        was finished around 1250. The ambulatory and chapels are older, 12<sup>th</sup>-century structures. The single tower of the west 
        façade was built around the year 980. The tower may offer a sense of what the west façade of the 
        Romanesque Chartres Cathedral once looked like.</p>
        <photo- width="100%">sPierre_1</photo->`);

popUp( "sousTerre", L, "Chapel of Notre-Dame de sous Terre",
       `<photo->notreDameDeSousTerre</photo->
        <photo->undergroundChapel</photo->
        <p>The Chapel of <i>Notre-Dame de sous Terre</i> holds a statue of the Virgin and Child that has long been the object of special 
           devotion because of miracles associated with it. The statue displayed here is a replica of a medieval one that was destroyed 
           in the French Revolution. Its original form is known from 17<sup>th</sup>-18th<sup>-c</sup>entury descriptions and an engraving, 
           which shows a type of statue that originated in the 11<sup>th</sup> century, the era when Fulbert began to rebuild the crypt.  
           Both the original and the modern replica were carved from dark wood, and have been associated with a group of images known as 
           “<ref- key="blackMadonnas">black Madonnas.</ref->” which were reputed to be copies of an ancient model of the Virgin Mary’s 
           true features.</p>
        <p>The chapel is opposite the <i>Puits des Saints-Forts</i>, which was linked in the Middle Ages to a 
           <ref- key="legendsDruids">legend</ref-> that Druids worshiped before a statue of "a virgin who will give birth," who, from a 
          Christian point of view, could only be Mary. In some versions of this legend, the well was part of the sacred druidic grotto 
          that held the statue, and because of its ancient connection to Mary, the cathedral was built around the site. 
          In reality, the earliest written version of this legend is dated to 1420. It is worth noting that in the mid-17<sup>th</sup> 
          century the canons of Chartres had the well paved over to end what they considered superstitious practices, suggesting that they 
          were skeptical of the cathedral’s druidic origins. </p>
        <p>Whatever its history, many have found spiritual inspiration in the chapel. 
           One of the two surviving pieces of the <ref- key="camisaPerSe"><i>sancta camisa</i></ref->, a piece of clothing
           said to have been worn by the Virgin Mary, is housed in a small reliquary in this chapel.  The larger piece
           is upstairs in the Martyrs Chapel.</p>`);

popUp( "the12", F, "the12.html", "Twelve Apostles" );



popUp( "throneOfWisdom", G, "Throne of Wisdom" );

popUp( "train", X, "Le petit Char’Train", "http://www.lepetittraindechartres.fr/", "Train");

popUp( "transeptCommon", F, "transeptCommon.html", "The Transcepts");

popUp( "vendome", T, "vendome");

popUp( "visitation",  G, "Visitation" );

popUp( "virginMary",   F,  "virginMary", "Virgin Mary");

popUp( "westCapitalScenes", F, "westCapitalScenes.jpg", "West Capital Scenes");

popUp( "west_front", T, "west_front" );

popUp( "topicSelect", F, "topicSelect", "Select Topic");

popUp( "treeOfJesseWin", F, "treeOfJesseWin.html", "Tree of Jesse" );

popUp( "wiseFoolishVirgins", L, "The Wise and Foolish Virgins",
       `The Wise and Foolish Virgins were a favorite way to illustrate one of Christ’s parables about the way into heaven. 
        A group of ten young women wait for their bridegrooms before their weddings. The brides represent the human soul, 
        longing to unite with its Bridegroom, Christ. Five of the virgins are shown standing upright attentively, holding 
        oil lamps upright. The five others slump as they have fallen asleep and spilled the oil from their lamps. They are 
        unable to light the way for their bridegrooms and are asleep as they approach, and so lose the chance to be united with their beloved.
       `)


popUp( "24Elders", L,
       "The 24 Elders of the Apocalypse",
       `<p>The 24 elders are described in the Book of <i>Revelation</i> as venerable people who sit on thrones around the throne of God.
           They play musical instruments and hold phials containing the prayers of believers.
           They are represented at Chartres Cathedral in the south rose window and in the central portal voussoirs of the west façade.
       </p>
       <photo- width="100%">southRoseElder</photo->
       `);

popUp( "zodiacWindow", L, "The Zodiac Window",
       `<p>The Zodiac window illustrates the cycle of the year by depicting each month's associated sign of the Zodiac along with 
        the <ref->Labors of the Months</ref->.  It is the third window on the right as you walk down the south portion of the
        ambulatory from the south transept.  It may be read from bottom to top, with the labors on the left and Zodiac signs on the right.</p>
        <photo- width="100%">zodiac</photo->`);

popUp( "zoomFP", F, "zoomFP.html", "Show Large Floor Plan");

popUp( "narrativeWindows",    F, "narrativeWindows",    "Narrative Windows");
popUp( "craftMerchantGuilds", F, "craftMerchantGuilds", "Tradespeople and Finance");
popUp( "clerestoryWindows",   F, "clerestoryWindows",   "Clerestory Windows");
popUp( "roseWindows",         F, "roseWindows",         "Rose Windows");
popUp( "grisailleWindows",    F, "grisailleWindows",    "Grisaille Windows");
popUp( "laterStainedGlass",   F, "laterStainedGlass",   "Later Stained Glass");


} // end of function definePopups





// _________________________________  Helper functions used by particular popups ________________________________________


     function guide_transBack()
     {
       return `
       <p>You are backing out of <br><br>
           &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
           <b>${currentSubtopic<=1?"Error" : allSubtopics[currentSubtopic].topic.text.en}</b><br><br>
              into the last page of <br><br>
           &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
           <b>${currentSubtopic<=1? "Error" : allSubtopics[currentSubtopic-1].topic.text.en}</b> </p>
        <p>Click the left-arrow icon again to continue backing up, or the right-arrow to move forward.</p>`
      };

     function guide_transForward()
     { return `
              <p>Transitioning 
               from <b>${currentSubtopic<=1 ? 'Error' :allSubtopics[currentSubtopic].topic.text.en}</b>
               to   <b>${currentSubtopic >= allSubtopics.length ? 'Error' : allSubtopics[currentSubtopic+1].topic.text.en}.</b>`
     };

//_______________________________________ keep at bottom of file _____________________________

logResourceFileLoaded( "popUp" );

//_____________________________________________________________________________

