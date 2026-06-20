// COPYRIGHT 2024, 2025, 2026 GARAY G. HENDRIX.  ALL RIGHTS RESERVED.

// ==========  The javascript in this file is to be included in all pages of the Chartres Guide ===========================
// ========================================================================================================================

// ============================================ GLOBAL VARS ===================================

var utteranceObj;
var textsToRead=[];
var textsToReadIndex;

var adjustedFontSize;  // will be the size of font used in ordinary text.
var allSubtopics = [ {topic:"reserved", x:0} ];  // The 0 position is reserved so that the 0 can be used as "none found" 
                                                 // when searching this list and returning the index of the item found

var autoElementDisplayOn =false;
var autoFont;  // if true, size fonts to fit display area.
var auxOverlay; // a division for displaying aux pages.
var auxStack = "";  // stack of aux pages visited since last subtopic of record.  A string separated by auxStackSeparator
var auxStackSeparator = "~~~";
var banner = new Object;
      banner.en = "Chartres Guide";
      banner.fr = "Guide Chartres";
var breadcrumbStyle = 1 // 0 => no section selection.  1 => show section selection (selection of true topics)
var cardHeight;
var cardWidth;
var commentaryStatus = "off";
var commentaryMachine;
var contentDiv;           // the <div> for the display of most content.
var contentDivPadding;
var contentDivDisplayWidth;  // Width of content division with padding and margin subtracted out
var currentPhoto;         // used during declaration of photos to associate photos with overlays 
var currentSubtopic;  // This is an index, not an object.  Zero is reserved.  first subtopic has index=1
var currentHref = "#";
var dummyParam = 0;       // used to round out "look" variables to 4 bits for a hex character encoding
var autoFont = false;  // use standard size font or expand font size to fill display width with 80-char text
var fontWidth;            // font width for content division.  numeric form of "1em" in content div.
var fpImageSrc_0 = "floorC_L.jpg";  // long (wide) version
var fpImageSrc_1 = "floorC_T.jpg";  // tall version
var fpOriginalWidth =  2500;  // width and height of the image of the floor plan image.
var fpOriginalHeight=  1667;
var floorPlanCode = 0;  // 0 for wide, 1 for tall
var fontScale = [0.42, 0.55, 0.75, 1, 1.3, 1.8, 2.4, 3.2];  // LIMIT of 8 to keep fontScaleIndex at 3 bits
var fontScaleIndex = 4;
var globalNewSubtopic;  // hack <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<
var glossaryEntries = {};
var guideJSFinished = false;  // set to true and throws event of same name when core .js files have finished.
                              // it is then OK to run page-specific .js code with everything else already defined
var havePhotosDirectory = false;
var haveRouteInfo = false;  // true if route info has been placed on the page
var homePageNumber = 1;
var howReached;  // The page is reached from "history", an "internalLink" from a guide page, or "externalLink"
var isCanterbury = true; // flag for UI that looks more like the Canterbury websit.
var isNavBarColored = true;


var KenBurnsExpansionPercent = 10;  // set this to a number between 0 and 100
var KenBurnsIterations = 200;    // number of steps from min to max size.  To be smooth, need min 10 steps per percent
var KenBurnsInterval = 4;    // milliseconds between steps
var KenBurnsMaxCycles = 10;   // Turn it off after this number of cycles
var KBPhotoMoves=0;
var KBphotoMoveDirection=1;
var KenBurnsOn = true;  //  boolean controlling use of KB movement
var KBTransform={};

var language="en";       // Will be set to en or fr if page is found in subdirectory of that name
var languagesAvailable = [  ["en", "English" ]
                           ,["fr", "Français"]
                         ];

var mapMode = true;      // automatically open floor plans on pages associated with points on the floor plan
var maxLineWidth;        // maximum width of a full line of text in the content division, where most information is presented.
var multilingual = false;  // Master switch for turning on or off the use of multiple langguages
var musicStatus = "off";
var musicMachine;
var lastWidth = window.outerWidth;
var linkNotes=[];       // array of parts (next page objects) associated with links from this page
var nextPageTypes = ["home", "topic", "auxTopic", "auxNotTopic", "transition", "emptyPage"];
var nextPageObject;  // if defined, it holdd properties of the new page we are about to jump to.
var nativeFont_EM_inPX;  // computed by finishNormapPage
var navBarFontSize;
var noX = true;          // turns off the use of X icon to close popups.  left and right arrows used instead.
var okToRenderPhotoTags = false;  // turns true when the content division is sized and photo.jpg loaded
var onAuxPage = false;     // auxilary pages providing more information, such as the definition of a word
var onAuxPageNoX = false;  // auxilary page, but X-icon to clear a popup is turned off and <= & => arrorw buttons do backup
var onEmptyPage = false;
var onHomePage = false;
var showEditorsVersion = false;   // A version of a page with photos replaced by text.  Used for editing and proof reading.
var onTransitionPage=false;
var onForwardTransition =  false;
var onBackwardTransition = false;
var onSearchResult = false;

var overlayTransSpeed = 3;  // values from 1 to 7.
var OSPEED = { maxDelay:12000, minDelay:2000, powerFactor:1 };
    OSPEED.powerFactor = Math.pow( OSPEED.maxDelay/OSPEED.minDelay, (1/6) ); 

var pagePathSeparator = " > "; // used to mark sequence of page openings when drilling down.  Looks like ==>
var pageType;

var PHOTOS = {};           //used to hold photos.
var photoCount=0;          // number of photos on the page created with the <photo-tag> tag. 
                           // (does not include overlays of photos)
var photoOverlayCount=0;   // Number of overlays of photos, used to highlight parts of photos.
var placedPhotos={}        // object.  Attributes will be photo keys.  
                           //          An attribute's value is the HTMP element of the photo parent DIV on this page, if any.
var popUpEntries = {};     // used to hold pop-up with "more information" about some subject.
var postedChanges=[];       // used by settings menu
var postponedTagRenderings=[];  // used to delay custom tag renderings until all needed data available
var preloadedImageCache;  // used to preload images
var LetNavbarScroll = false;   // lets navigation/banner bar at top of page scroll up out of view
                           // possible properties include url and type.
var showRouteInfo = true;      // makes <route-> tags display with infor about how to walk from one tour point to the next
var sideBarDiv;            // For wide screens showwing topics, the sidebar division
var sidebarGlass = true;   // true if sidebar has images in the background
var spotBrightness = 0.1;
var startTime;              // timestamp for beginning of guide.js execution
var stOfRecord = 0;         // subtopic of record. The subtopic we are officially looking at, even if a new subtopic is open as an aux
var stFromUrlParams;        // A subtopic number passed as ?C=nn in a url.  eg page.html?C=5.  Used for emptypage.
var STYLselected=0;         // style selected.  an index number.
var superTopic = null;
                             // tb = tool bar
var tbShowAudio = true;      // tbShow params congtrol whether an icon is on the tool bar or ordinary pages
var tbShowMenu  = true;
var tbShowSettings = true;
var tbShowShare = false;
var tbShowPrevTopic = true;
var tbShowNextTopic = true;
var tbShowHome  = true;
var tbShowVDots = false
var useAuxOverlay = false;  // controls style of display of aux pages
var useCardStacks = 0;  // true=> stcks of cards.   false=> separate page for each topic (section) to show its subtopics

/// VERSION;                // version number set by file version.js

var widthImpliedFontSize;
var wKey;  // Used to hold the word for a glossary lookup or a key for a popup

var tbIcons = [ 
 {name: 'Audio',    icon: 'audioOn', op:'handleAudioButton( event )',  auxilary:" id='speaker'" },
           // note, audio also has an audioOff state
 {name: 'Share',    icon: 'share',    op:'showShare( event   )',       auxilary:""},

 //{name: 'Settings', icon: 'settings', op:'showSettings( event )',      auxilary:""},

 {name: 'Settings', icon: 'settings', op:"jumpTo('settings', true)",      auxilary:""},

 {name: 'PrevTopic',icon: 'left',     op:'subtopicPrev( event )',      auxilary:""},
 {name: 'Home',     icon: 'home',     op:'goHome( event )',            auxilary:""},
 {name: 'NextTopic',icon: 'right',    op:'subtopicNext( event )',      auxilary:""},
 {name: 'VDots',    icon: 'vDots',    op:'vDotsMenu( event )',         auxilary:""},
 {name: 'Menu',     icon: 'menu',     op:"jumpTo('menu')",             auxilary:""}];

var topics = new Array();
var touchScreen = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0)
var URLBase = "";        // may get set to "../" to indicate that page was found in a subdirectory
var forceFullScreen=false;  // Forces wide view.  used by some aux pages
var longVersion = false ;       // version defaults to Short
var useFullWidth= false; // if true, text lines are allowed to be very long to fill the width of the page.
var viewportHeight =  window.innerHeight|| document.documentElement.clientHeight|| document.body.clientHeight;
var viewportWidth  =  window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;

var isNarrowScreen = ( viewportWidth  < 600  )
var isWideScreen  =  ( viewportWidth >= 1200 )
var widthCode = isNarrowScreen ? "n" : isWideScreen ? "w" : "m";  // narrow, wide, medium

var xCancel = `<a href="#" onclick="hideDropdownListsEvent(event)"><b>X</b></a>`; // close "drop down or pop up";

var pageTitleOnNavbar = true;
var okToHideDropdowns = false;
  var openFolder   =  `<img src="../${VERSION}/icons/folderOpen.png"    width="20.0em" style="float:left">`;
  var closedFolder =  `<img src="../${VERSION}/icons/folderClosed.png"  width="20.0em" style="float:left">`;
  var topFolderOpen = true;
var lookParameters = [ 
                         {name:"autoFont",       bits:1, type:"boolean" },


                         {name:"longVersion",       bits:1, type:"boolean" },
                         {name:"mapMode",           bits:1, type:"boolean" }, 
                         {name:"pageTitleOnNavbar", bits:1, type:"boolean" },
                         {name:"LetNavbarScroll",   bits:1, type:"boolean" },


                         {name:"tbShowAudio",       bits:1, type:"boolean" },
                         {name:"tbShowMenu",        bits:1, type:"boolean" },
                         {name:"tbShowSettings",    bits:1, type:"boolean" },
                         {name:"tbShowPrevTopic",   bits:1, type:"boolean" },


                         {name:"tbShowNextTopic",   bits:1, type:"boolean" },
                         {name:"tbShowHome",        bits:1, type:"boolean" },
                         {name:"tbShowShare",       bits:1, type:"boolean" },
                         {name:"tbShowVDots",       bits:1, type:"boolean" },



                         {name:"homePageNumber",    bits:1, type:"number"  }, // only 2 home pages


                         {name:"STYLselected",      bits:2, type:"number"  },  
                         {name:"floorPlanCode",     bits:1, type:"number"  }, 
                         {name:"showRouteInfo",     bits:1, type:"boolean" },

                         {name:"overlayTransSpeed", bits:3, type:"number"  },  // speed for transitioning overlays on photos
                         {name:"KenBurnsOn",        bits:1, type:"boolean" },


                         {name:"useFullWidth",      bits:1, type:"boolean" },
                         {name:"fontScaleIndex",    bits:3, type:"number"  }, 

                         {namee:"useCardStacks",    bits:1, type:"boolean" },  // true=> chard stacks.  false=>section pages for topic sections
                         {namee:"sidebarGlass",     bits:1, type:"boolean" },  // true if sidebar has images in the background

                     ];

// LOOK PARAMETERS EXCLUDED BECAUSE OF PROBLEMS WITH commentaryMachine
                      // {name:"autoElementDisplayOn",    bits:1, type:"boolean" },


   
// ============================================ GLOBAL VARS AND FUNCTIONS RELATED TO STYLES ============

var STYL = new Object; 

var whiteImg = `../${VERSION}/photos/westElevationLite.jpg`;
var darkImg  = `../${VERSION}/photos/chartresLights.jpg`;

STYLprop( "name_en",            "white",   "black",     "glass",      "blue"    );  // include a name for each language
STYLprop( "name_fr",            "blanc",   "noir",      "vitrail",    "bleu"    );
STYLprop( "bgColor",            "white",   "black",     "black",      "blue"    );
STYLprop( "glass",              "",         "",         "yes",         ""       );

STYLprop( "navbarBorderColor",  "#CC0000",  "#993333",  "white",      "white"   );

STYLprop( "contentFontColor",   "#000099",  "#FFFFFF",  "white",      "white"   );
STYLprop( "contentLinkColor",   "#6666FF",  "#00CCEE",  "#FFEE00",    "#FFCC00" );

STYLprop( "photoBorderColor",   "#000099",  "#FFAA66",  "#FF0000",    "#9999FF" );

STYLprop( "photoButtonColor",   "white",    "#333333",  "#000099",    "#0000CC" );
STYLprop( "photoButtonShine",   "#9999FF",  "#FFFFFF",  "#9999FF",    "#FFFFFF" );
STYLprop( "photoButtonShade",   "#6666CC",  "#9999AA",  "#3333CC",    "#6666FF" );
STYLprop( "photoButtonHilight", "#FF0000",  "#FF0000",  "#FF0000",    "#FF0000" );  // text color of hiighlighted button



STYLprop( "cardFrameColor",     "#000099",  "#3333FF",  "#3333FF",     "#FF0000" );
STYLprop( "selectedTopicBGC",   "#CCCCFF",  "#666666",  "#666666",     "#9999FF" );
STYLprop( "dotsBackground",     "white",    "#AAAAAA",  "#AAAAAA",     "#AAAAAA" );

STYLprop( "home0image",          whiteImg,   darkImg,   darkImg,         darkImg );


STYLprop( "L2A_color_link",      "#6666FF",   "#BBEEFF", "#FFEE00",   "#FFCC00"  ); // <a> links ordinary
STYLprop( "L2A_color_visited",   "#999999",   "#006699", "#DDCC00",   "#DDAA00"  );
STYLprop( "L2A_color_hover",     "#FF0000",   "#FF0000", "#FF0000",   "#FF0000"  );
STYLprop( "L2A_color_active",    "#FFFFFF",   "#000000", "#000000",   "#0000FF"  );
STYLprop( "L2A_BGcolor_active",  "#000000",   "#FFFFFF", "#FFFFFF",   "#FF9999"  );


STYLprop( "L2G_color_link",      "#6666FF",   "#BBEEFF", "#FFEE00",   "#FFCC00"  ); // links to golssary
STYLprop( "L2G_color_visited",   "#999999",   "#006699", "#DDCC00",   "#DDAA00"  );
STYLprop( "L2G_color_hover",     "#FF0000",   "#FF0000", "#FF0000",   "#FF0000"  );
STYLprop( "L2G_color_active",    "#FFFFFF",   "#000000", "#000000",   "#0000FF"  );
STYLprop( "L2G_BGcolor_active",  "#000000",   "#FFFFFF", "#FFFFFF",   "#FF9999"  );


STYLprop( "L2P_color_link",      "#6666FF",   "#BBEEFF", "#FFEE00",   "#FFCC00"  ); // links to popups
STYLprop( "L2P_color_visited",   "#999999",   "#006699", "#DDCC00",   "#DDAA00"  );
STYLprop( "L2P_color_hover",     "#FF0000",   "#FF0000", "#FF0000",   "#FF0000"  );
STYLprop( "L2P_color_active",    "#FFFFFF",   "#000000", "#000000",   "#0000FF"  );
STYLprop( "L2P_BGcolor_active",  "#000000",   "#FFFFFF", "#FFFFFF",   "#FF9999"  );


STYLprop( "L2T_color_link",      "#6666FF",   "#BBEEFF", "#FFEE00",   "#FFCC00"  ); // links to topics
STYLprop( "L2T_color_visited",   "#999999",   "#006699", "#DDCC00",   "#DDAA00"  );
STYLprop( "L2T_color_hover",     "#FF0000",   "#FF0000", "#FF0000",   "#FF0000"  );
STYLprop( "L2T_color_active",    "#FFFFFF",   "#000000", "#000000",   "#0000FF"  );
STYLprop( "L2T_BGcolor_active",  "#000000",   "#FFFFFF", "#FFFFFF",   "#FF9999"  );

STYLprop( "routeColor",          "#000000",   "#DDDDDD",   "#DDDDDD", "#000099"  );
STYLprop( "routeBGColor",        "#FFFFE0",   "#000050",   "#333333", "#CCCCAA"  );


STYLprop( "ddColor",             "#0000FF",   "#CCCCFF",   "#CCCCFF", "#EE0000"  );
STYLprop( "ddBGColor",           "#FFFFE0",   "#333333",   "#333333", "#FFFFE0"  );
STYLprop( "ddLinkColor",         "#0000FF",   "#FFFFE0",   "#FFFFE0", "#0000FF"  );
STYLprop( "ddVisitedColor",      "#000050",   "#EEEED0",   "#FFFFE0", "#000050"  );





// key                           "white"      "black"      "glass"    "blue" 


function STYLprop( prop )  // The "Style Properties" function is called with several arguments
{                          // the first is the name of the property
                           // the rest are values for the different types of styles, by number
  var valueArray = [];
  for (let i=1; i<arguments.length; i++){ valueArray.push(arguments[i]) };
  STYL[prop]=valueArray;
}

function css( prop )
{ 
    return STYL[prop][STYLselected];
 }



// =========================================  TRANSLATIONS FOR CONTROLS  =====


var linguaGloss = 
{
  enter:         ["Enter",              "Découvrir"],
  outlineView:   ["Outline view",       "Vue Plan" ],
  pictorialView: ["Pictorial view",     "Vue picturale" ],
  versionShort:  ["See Short Version",  "Voir la version courte" ],
  versionLong:   ["See Long Version",   "Voir la version longue" ],
  language:      ["Language:",          "Langue:" ],
  fpButton:      ["Show Location on Floor Plan", "Afficher l'emplacement sur le plan d'étage" ],
  routeButton:   ["Display Walking Instructions",  "FR: Display Walking Instructions"],
  displayTitle:  ["Display current topic on banner bar?<br>Includes drop-down outline of all topics.", "Afficher le titre de la page actuelle sur la barre de bannière ?"],
  displayFpSel:  ["By default, show expanded floor plan (rather than a floor-plan button) on pages related to locations in the cathedral?" ,
                      `Par défaut, afficher un plan d'étage étendu (plutôt qu'un bouton de plan d'étage) 
                       sur les pages liées aux emplacements de la cathédrale ?` ],
  scrollNavSel:  ["Allow control bar at top of page to scroll out of view?", 
                      "Autoriser la barre de contrôle en haut de la page à défiler hors de la vue ?" ],
  fontSizeSel:   ["Select font size:", "Sélectionner une police de caractère :" ],
  themeSel:      ["Select a color theme:", "Sélectionnez un thème de couleur :" ],
  apply:         ["Apply", "Appliquer" ],
  cancel:        ["Cancel", "Annuler"] ,
  yes:           ["Yes", "Oui"],
  no:            ["No", "Non" ],
  automatic:     ["automatic", "automatique" ],
  startCommentary:   ["Start Commentary",   "Démarrer le commentaire" ],
  resumeCommentary:  ["Resume Commentry",   "Reprendre le commentaire" ],
  restartCommentary: ["Restart Commentary", "Redémarrer le commentaire" ],
  playMusic:         ["Play Music",         "Jouer de la musique" ],
  resumeMusic:      ["Resume Music",       "Reprendre la musique" ],
  restartMusic:      ["Restart Music",      "Redémarrer la musique" ],

  Audio:         ["Audio Control",  "FR: Audio Control"],
  Menu:          ["Outline",        "FR: Outline"],
  Settings:      ["Settings",       "FR: Settings"],
  Share:         ["Share",          "FR: Share"],
  PrevTopic:     ["Previous Topic", "FR: Previous Topic"],
  Home:          ["Go Home",        "FR: Go Home"],
  NextTopic:     ["Next Topic",     "FR: Next Topic"],

  vDotMenu:      ["Highlight tools to appear on toolbar at top of screen",
                   "French version needed"]
}

function lingua( tag )
{
  languageIndex = (language=="en") ? 0 : 1;
  var expansions= linguaGloss[ tag ];
  if ( !expansions || expansions[languageIndex]=="" ){ return "NEED " + tag };
  return expansions[languageIndex];
}




// ======================================= FUNCTION DEFINITIONS  =========================

function log(...x){console.log(...x)};

function error(x){log("ERROR: " + x)};

function notification(x){log("#####__ " + x + "__#####")};




function fixSpecialCharacters( str )
{
if ( str == undefined ) {return undefined };
  var cs = 
      [                     //    characterSubstitutions
        ['“', '"', '"'],
        ['”', '"', '"'],
        ["‘", "'", "'"],
        ["’", "'", "'"],
        ["©", "&copy",    "\u00A9"],
        ["À", "&Agrave;", "\u00C0"], 
        ["à", "&agrave;", "\u00E0"], 
        ["Â", "&Acirc;",  "\u00C2"], 
        ["â", "&acirc;",  "\u00E2"], 
        ["Æ", "&AElig;",  "\u00C6"], 
        ["æ", "&aelig;",  "\u00E6"], 
        ["Ç", "&Ccedil;", "\u00C7"], 
        ["ç", "&ccedil;", "\u00E7"],  
        ["È", "&Egrave;", "\u00C8"], 
        ["è", "&egrave;", "\u00E8"], 
        ["É", "&Eacute;", "\u00C9"], 
        ["é", "&eacute;", "\u00E9"], 
        ["Ê", "&Ecirc;",  "\u00CA"], 
        ["ê", "&ecirc;",  "\u00EA"], 
        ["Ë", "&Euml;",   "\u00CB"], 
        ["ë", "&euml;",   "\u00EB"], 
        ["Î", "&Icirc;",  "\u00CE"], 
        ["î", "&icirc;",  "\u00EE"], 
        ["Ï", "&Iuml;",   "\u00CF"], 
        ["ï", "&iuml;",   "\u00EF"], 
        ["Ô", "&Ocirc;",  "\u00D4"], 
        ["ô", "&ocirc;",  "\u00F4"],
        ["Œ", "&OElig;",  "\u0152"], 
        ["œ", "&oelig;",  "\u0153"], 
        ["Ù", "&Ugrave;", "\u00D9"], 
        ["ù", "&ugrave;", "\u00F9"], 
        ["Û", "&Ucirc;",  "\u00DB"], 
        ["û", "&ucirc;",  "\u00FB"], 
        ["Ü", "&Uuml;",   "\u00DC"], 
        ["ü", "&uuml;",   "\u00FC"], 
        ["«", "&laquo;",  "\u00AB"], 
        ["»", "&raquo;",  "\u00BB"], 
        ["€", "&euro;",   "\u20AC"]
      ];
  for( let i=0; i< cs.length; i++)
     { 
       str =  eval( 'str.replace(' + "/" + cs[i][0] + "/g" +',  cs[i][2] )')
     };
  return str;
}




// ================================= Functions for creating Topics and Subtopicss
function topic (ENText, FRText)
  {
    var t = new Object();
    t.text = new Object();
    t.text.en = fixSpecialCharacters( ENText );
    t.text.fr = fixSpecialCharacters( FRText );

    t.longtext = new Object();
    t.longtext.en = fixSpecialCharacters( ENText );
    t.longtext.fr = fixSpecialCharacters( FRText );


    t.folderOpen = false;                 // for outline display
    t.folderContainsSelectedST = false;   // folder contains selected subtopic

    t.level = "normal";
    t.superTopic = superTopic;
    if (superTopic !== null) 
    { 
       t.level = "sub" ; 
       t.longtext.en = fixSpecialCharacters( superTopic.preamble.en + " " + t.text.en );
       t.longtext.fr = fixSpecialCharacters( superTopic.preamble.fr + " " + t.text.fr );
    };
    t.subtopics = new Array(); 
    t.selected = false;
    t.index = topics.length;
    topics.push( t );
    return t;
  };

function getTopicByName(name)
{
  for (var i=0; i<topics.length; i++)
    {  if ( topics[i].text[language]==fixSpecialCharacters(name) ){ return topics[i] }};
  error("In getTopicByName with name=" + name + " but no topic found.");
  return undefined;
}

function subTopic (mapX, mapY, cardPhoto, href, ENText, FRText, navTitle )  // navTitle is optional.  English only
{
    var s = new Object();
    var t = topics[topics.length-1];
    var textSuffix = (href == "") ? " #" : "";
    s.x = mapX;
    s.y = mapY;
    s.cardPhoto = cardPhoto;
    s.text = new Object();
    s.text.en = fixSpecialCharacters( ENText + textSuffix );
    s.text.fr = fixSpecialCharacters( FRText + ((href.charAt(0)=="*") ? " #f" : textSuffix));
    s.href = href;       // NOTE: if the href begins with "*", it is english only
    s.navTitle = fixSpecialCharacters( navTitle || ENText );  // short titles to use in auxStack
    s.topic = t;
    s.selected = false;
    t.subtopics.push(s);
    s.index = allSubtopics.length;
    allSubtopics.push(s);
    return s;
};


function urTopic( ENoutlineText, ENtopicPreamble, FRoutlineText, FRtopicPreamble )
  {
     var s = topic( ENoutlineText, FRoutlineText ) ;
     s.level = "ur";
     s.preamble = new Object();
     s.preamble.en = fixSpecialCharacters( ENtopicPreamble )
     s.preamble.fr = fixSpecialCharacters( FRtopicPreamble );
     superTopic = s;
     return s;
  };

function endUrTopic ()
  {
    superTopic = null;
  };



function isUrSubtopic( s )
{
  return s.topic.level == "sub";
}




function openFoldersContainingST( s )
{
      t = s.topic;
      s.selected = true;
      t.selected = true; 
      t.folderOpen = true;                  // start-up condition that could change
      t.folderContainsSelectedST = true;    // folder contains selected subtopic
      if ( t.level == "sub" ) 
      {
         t = t.superTopic;
         t.folderOpen = true;                  // start-up condition that could change
         t.folderContainsSelectedST = true;    // folder contains selected subtopic
      }
}

//   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^   end of Topic Functions  ^^^^^^^^^^^^^^^^^^^^^^^^^



// ====================  Custom Tags  =============================================




function createCustomTag( tag )  // given tag= xxx-, creates <xxx-> and <xxx-tag>
{
  var tagBase = tag.split("-")[0];
  var callBack = "ccb4" + tagBase + "Tag";
  createCustomTag2( tagBase + "-",    tagBase + "Tag",  callBack )
  createCustomTag2( tagBase + "-tag", tagBase + "Tag2", callBack )
}


function createCustomTag2( tag, className, callBack )
{
  var fun = new Function(`return class ${className} extends HTMLElement 
                               {
                                  constructor() { super(); return this  };
                                  connectedCallback() { ${callBack}( this ) } ;
                                }
                        `);

  window.customElements.define(tag, fun());
}



function replaceElement( element, tagType, innerHTML )
{  // used to implement custom tags by replacing their elements with other html.
   // tagType is the type of element to use in the replacement.  "span" and "div" are the usual options.

   var newE = document.createElement(tagType);
   newE.innerHTML=innerHTML; 
   element.replaceWith(newE);
}





function delayCustomTags()
{
  setTimeout(createCustomTags, 1)
}


function createCustomTags()
{
  createCustomTag('clear-');
  createCustomTag('eval-');
  createCustomTag('gloss-')
  createCustomTag('iou-')
  createCustomTag4photo();
  createCustomTag('popup-')
  createCustomTag('red-');
  createCustomTag('ref-');
  createCustomTag('route-');
  createCustomTag('dphoto-'); // display photo at new location
  createCustomTag('topic-');
}


document.addEventListener('DOMContentLoaded', delayCustomTags())



// ========================================================================================
// ================================== PHOTO-TAG FUNCTIONS  ================================
// ========================================================================================

            //----------------------------------
            //         Defining Photos  
            //----------------------------------

function photo( tag, width, height, focus, src, title, comment, attribution )   // width and height just need to be in the right ratio.
{
  tag = getCanonicalKey( tag );
  if ( src.indexOf(".") < 0 ){ src = src + ".jpg" }; // Add jpg file type if none specified.
  currentPhoto={ tag: tag, type: "direct", hwRatio: height/width, focus: focus, src: src, 
                 title:       fixSpecialCharacters(title), 
                 comment:     fixSpecialCharacters( comment ), 
                 attribution: fixSpecialCharacters( attribution )};
  PHOTOS[tag]=currentPhoto;
  havePhotosDirectory=true;
}



       // Just after you call photo(...), you can call photoOverlays(...)
       // photoOverlays takes any number of strings as it arguments.
       // Each string becomes a label for an overlay.
       // Strings will link to photo files.  
       // These file names are derrived from the name of the principal photo's src
       // by removing the extension (usually .jpg) and then adding _n.png
       // where n is the number of the argument, counting from 1.
       // Overlays must be .png files (to support transparency).
function photoOverlays(...overlays ) // may be called with any number of arguments, each a string representing the name of an overlay
{
  currentPhoto["overlays"] = overlays;
  currentPhoto["focus"] = "N";  // A photo with overlays cannot have a Ken Burns focus.
  currentPhoto["overlayOpacity"] = 0.3;  
}

function photoOpaqueOverlays() // may be called with any number of arguments
{
  photoOverlays( ...arguments );  // The "..." spreads the arguments for the function call.  "arguments" is the array of argument values passed to photoOpaqueOverlays
  currentPhoto["overlayOpacity"] = 1;  
}

function photoReuse( newTag, oldTag, title, comment, overlay)  // overlay is optional
{
  newTag = getCanonicalKey( newTag );
  oldTag = getCanonicalKey( oldTag );
  var currentPhoto={          tag: newTag, 
                              type: "indirect", 
                       indirectTag: oldTag, 
                             title: title, 
                           comment: comment, 
                   selectedOverlay: overlay };
  PHOTOS[newTag]=currentPhoto;
}


function finishPhotoReuseEntries()
{
  var pArray = Object.entries(PHOTOS);
  var photo;
  var referencdePhoto;
  var i;

  for(var [key, photo] of pArray )
  {                      
      if (photo.type == "indirect")  // ___________ If using an indirect reference, get attributes from referenced photo ________
      {
        referencedPhoto       =  PHOTOS[photo.indirectTag];
        if( referencedPhoto.type != "direct" ){error(`Indirect Photo with tag="${photo.tag} is referencing "${referencedPhoto.tag}," which is not "direct".`)};
        photo.focus          = "N"
        photo.hwRatio        = referencedPhoto.hwRatio;
        photo.src            = referencedPhoto.src;
        photo.attribution    = referencedPhoto.attribution;
        photo.overlays       = referencedPhoto.overlays;
        photo.overlayOpacity = referencedPhoto.overlayOpacity;
      }
  }
}

          //___________________________________
          //________ Using photos _____________
          //___________________________________



function createCustomTag4photo( )
{
    // This function creates tags for <photo-> and <photo-tag>, which do the same thing.
    // Sorry to replacate the code twice, but attempts to put common code in a function failed.

  class photoTag extends HTMLElement 
  {
    static observedAttributes = ["width", "float", "overlay"];
    constructor() { super();  };
    connectedCallback() { ccb4photoTag( this ) } ;
    attrributeChangedCallback(aName, oldValue, newValue){ photoTagAttributeChange(aName, oldValue, newValue) };
  }
  window.customElements.define('photo-tag', photoTag);



  class photoTag2 extends HTMLElement 
  {
    static observedAttributes = ["width", "float"];
    constructor() { super();  };
    connectedCallback() { ccb4photoTag( this ) } ;
    attrributeChangedCallback(aName, oldValue, newValue){ photoTagAttributeChange(aName, oldValue, newValue) };
  }
  window.customElements.define('photo-', photoTag2);

}


function photoTagAttributeChange(aName, oldValue, newValue)
{
  // this function could be used to respond to changes in tag attributes, such as a change in width made by javascript
}



function mustWait( fun, element, text )
{
      if (text === undefined || text == "" ||  (! okToRenderPhotoTags) )
      {
         //  must wait for element to load or content division to be sized or for all .js files to load.
        postponedTagRenderings.push( [fun, element] );
        return true;
      }
      return false;
}

function doPostponedTags()      // render tags that have been waiting for prerequisite date
{
  notification("===== doPostponedTags ===== " + tStampStr());
  var postponed;
  var fun;
  var e;

  for ( i=0; i<postponedTagRenderings.length; i++)
  {
    postponed = postponedTagRenderings[i];
    fun = postponed[0];  // function
    e = postponed[1];    // element
    eval( fun+"(e,true)");
   }
}



// ____________________________ PHOTO-TAG CALL BACK  _____________________________________
//________________________________________________________________________________________


                                               //                                      ============================
function ccb4photoTag( element, wasPosponed )  // custon callback for photo tag        ===  PHOTO-TAG CALL BACK ===
{       
                                               //                                      ____________________________
      var imgBorderWidth = 2;
      var imgStyle =  `width: 100%; border-style: none; position: relative;`; 
      var wrapperDivStyle;
      var imgDivStyle = `overflow: hidden;`;
      var wrapper = document.createElement('span');
      var temp;
      var width;
      var newUrl;
      var jsCode;
      var originalWidth;
      var photo;
      var isPostageStamp = false;
      var tagOverlay = false;
      var title;
      var titleMain;            // Used to talk about the main thing being illustrated in an image
      var titleExtension = "";  // Used to talk about the artwork and artist, when a photo is of a piece of art.
                                // Note: "attributions" are about the photographer of the art
      var kbText="";

      var photoTag =   getLookupKey( element );
      if (mustWait( "ccb4photoTag", element, photoTag )) { return };

      wrapper.classList.add("photo");

      // _______ Special code for inclusion of a <photo-> tag inside a <route-> tag _____________________
      // suppose the html for a page contains 
      //      <route->Go here and there.<photo->photoName</photo-></route->
      // The <route-> tag will be encountered first and postponed.
      // But the html inside the tag will be processed by the parser, causing the <photo-> tag to be processed.
      // The <photo-> tag will also be postponed.
      // During processing of postponed tags, the <route-> will fire first because it was encountered first.
      // It will create a wrapper with a special background color and then dump the the content of the route tag as new html within the wrapper.
      // The wrapper replaces the old element.
      // The new html inserted into the wrapper is "Go here and there.<photo->photoName</photo->"
      // This  causes a new call to the photo tag handler.  All photos are loaded, so there is no need to wait.  The photo is added.
      // But the old photo tag that was postponed then comes up.  It has been made redundant by the new html inserted into the 
      // wrapper for the <route-> tag and its element is no longer in the body.  It is junk that needs to be tossed.
      if (  ! elementInElement(element, window.document.body) )
      {element.innerHTML="VOID ggh"; return};

      // ______ Get the photo referenced by the tag.  Send error if undefined. ___________
      photo = PHOTOS[photoTag];
      if (photo == undefined)
      {
        wrapper.innerHTML=`<span style="color:red">ERROR rendering photo.  photoKey="${photoTag}" not defined as a photo.</span>`;
        element.replaceWith( wrapper );
        return;
      }


      // ____ Consider Single Overlay
      // See whether a single overlay is to be displayed over the primary image.
      // This could be specified within the photo tag like <photo- overlay="Text of Button">tagOfThePhoto</photo->.
      // Or, for "indirect" photos, could come from photo.selectedOverlay.
      // If an overlay is specified, shown photo without buttons but with the one selected overlay placed over the underlying image.  ____________
      tagOverlay = element.getAttribute("overlay") || photo.selectedOverlay || false;

      //  Will have buttons to select overlay, but not if request is for only one overlay.  Must have mutliple overlays available.
      var haveOverlayButtons = !tagOverlay && !(photo.overlays === undefined || ! photo.overlays || photo.overlays.length==0);


      // __________Get width from the tag, if specified, and adjust ____________
      width = element.getAttribute("width") || "46%"; // If you go over 46%, photos will not float side by side.
      originalWidth = width;
      if ( width == "ps" ) 
      { 
         isPostageStamp = true;
         width = 25 / Math.max(1, photo.hwRatio);  // ps = Postage Stamp size.  No more than 25% and less if image is tall.
      }
      else 
      { if ( isNarrowScreen ){ width="100%" };  // For narrow screens, always use the full width.
        // strip off %
        width = 0 + width.substring(0,width.length-1);  // strips off %.  For example, 60% -> 60.
      }

      // _____________ Calculate actual widths in px _________________
      var availableWidth=Math.min( contentDivDisplayWidth, viewportWidth-10);
      var sideMargin = Math.min( availableWidth*0.02, 10);


      var divWidth =  availableWidth*width/100  - 2*imgBorderWidth; 
      var divHeight = divWidth*photo.hwRatio;
      var imgWidth  = divWidth - 2*imgBorderWidth; 
      var imgHeight = imgWidth*photo.hwRatio;
      var leftMargin=0;
      var rightMargin=0;
      var maxButtonWidth=Math.min(imgWidth, availableWidth*0.92-divWidth);


      // __________ If editors version, just show photo simply and get out. ___________
      if ( showEditorsVersion )
      {
         wrapper.innerHTML=
          ` <div style="color:red; background-color: #FFFFCC; padding:1em">` +
               (isPostageStamp ? `<clear-></clear-><img style="float:right; width:${imgWidth}px; height:${imgHeight}px" src="../${VERSION}/photos/${photo.src}">`: "") +
               `photoKey: ${photoTag}<br>` +
               `TITLE: ${photo.title}<br>` +
               `COMMENT: ${photo.comment}<br>` +
               `ATTRIBUTION: ${photo.attribution}<br>` +
               `OVERLAYS: ${overlaysAsString(photo.overlays)}
            </div><br>`;
         element.replaceWith( wrapper );
         return;
      }

      // ___ Flag error if no attribution is provided __
      if ( photo.comment && (photo.commment    != "")) {  text = text + '<hr style="margin:0px">' + photo.comment } ;

      // ___________ Get float position  from tag or default right ____________
      var float = element.getAttribute("float") || "right";

      // ____________ Get "buttonsBelow" Boolean from tag  _______________ 
      var buttonsBelow = element.getAttribute("buttonsBelow");
          buttonsBelow = (buttonsBelow == "true"  || buttonsBelow == "1");
      var keepButtonsInPhotoDiv = !buttonsBelow;
      var k;

      // ____________ Adjust title if it contains a "|" character. ____________
      // a "|" separates the title into two parts.  First part is in bold. 
      //                                            Second part normal on new line.
      title=photo.title;
      k = photo.title.indexOf("|");
      if (k>= 0)
      {
        titleMain = photo.title.slice(0,k).trim();
        titleExtension = photo.title.slice(k+1).trim();
        title = "<b>" + title + "</b><br>" + titleExtension;
      }
      else
      {
        title = "<b>" + photo.title + "</b>"
      }


      // ____________ Start building the HTML to substitute for the tag _________________

      var text = "";  // This will hold the HTML string substituted for the <photo-> tag


      // ______________ Text and control for KenBurns movement control ___________
      //
      // First build the KenBurrns control, which will float right.
      if ( photo.focus != "N" )  // have KenBurns movement.  add control to turn it off/on
      {
            if( KenBurnsOn )
            {  kbText=`<a href="javascript:handlePhotoSettings(${photoCount})">
                         <span style="word-wrap:break-word; width:100%; font-weight:550; font-size:80%;
                                           font-family: Courier New, Lucida, Console, Monaco, ui-monospace">
                           Stop&nbsp;Movement</span></a>
                     &nbsp;&nbsp;&nbsp;`
            }

            text = `<img    id="pControl_${photoCount}"  
                         style="width:2em; float:right" 
                           src="../${VERSION}/icons/settings.png"
                       onclick="handlePhotoSettings(${photoCount})">`;
      }


      // ____________ Add title.  KenBurns control floats right, so the title is in prominant position at left  _____
      text = text + title;
      if ( (!photo.attribution) || (photo.attribution == "") ){ error(`Photo "${photo.tag}" has no attribution.`)};
      
      newUrl = url4jumpTo('enlarge', true, '', '?photoTag='+photoTag, 'Photo Info');
      text = text + 
                   `<div style="width:100%; text-align: right; float:right">
                     ${kbText}
                     <a href="${newUrl}">
                         <span style="word-wrap:break-word; width:100%; font-weight:550;
                                           font-family: Courier New, Lucida, Console, Monaco, ui-monospace">
                           Attribution/<wbr>Enlargement
                         </span></a>
                   </div>` ;

      // _______ increase count of photos on page.  Counts are used in IDs.
      //         Base photo and each overaly are  counted.
      photoCount++;
      var basePhotoCount=photoCount;

      // ______________ Go set up all overlays, if any, and associated buttons ______
      var overlayParts = getPhotoOverlays(photo, photoCount, tagOverlay, maxButtonWidth) || ["",""];
      var overlayImages = overlayParts[0];
      var overlayButtons = overlayParts[1];

      // ____________ Set margins for gutter between photos _________
      if ( float=="left" )
      { leftMargin=0; rightMargin=sideMargin }
      else
      { leftMargin=sideMargin; rightMargin=0; float="right" }

      // __________  Establis CSS styles for parts of photo frame _____
      var wrapperDivStyle = 
       `float: ${float}; position: relative; width: ${divWidth}px; min-height: ${divHeight}px; 
        margin-left: ${leftMargin}px; margin-right: ${rightMargin}px; margin-bottom:1em`;

      var imgDivStyle = `overflow: hidden; width: ${imgWidth}px; height: ${imgHeight}px; border-style: none;`;

      var imgStyle =  `width: ${imgWidth}px; height: ${imgHeight}px; border-style: none; position: relative`; 

      var img = `<img id="i${basePhotoCount}" class="photo" style="${imgStyle}" src="../${VERSION}/photos/${photo.src}" alt="${title}">`;

     // _________ Construct the HTML substitute for the <photo-> tag _______________
      jsCode = js4JumpTo('enlarge', true, '', '?photoTag='+photoTag, 'Enlarge/Attributions')
      wrapper.innerHTML= 
                         `<div class="photo" style='${wrapperDivStyle}'> 
                              <div id="p${basePhotoCount}" class="tight" data-focus="${photo.focus}"  style="${imgDivStyle}; "
                                  onclick="${jsCode}">
                                  ${img}
                                  ${overlayImages}
                              </div>
                              <div style="position:relative; padding-left: 5px; padding-right: 5px; width: ${imgWidth}px;">
                                 <span style='font-size: 0.8em'>${text}</span>
                                 ${(!buttonsBelow && overlayButtons!="") ? ("<hr>" + overlayButtons) : ""}
                              </div>
                           </div>
                           ${((!buttonsBelow) || overlayButtons=="") ? "" : "<br>" + overlayButtons }`;

       element.replaceWith( wrapper );
       element = wrapper;
       placedPhotos[photoTag] = `p${basePhotoCount}`;


       // ___________ Post-Replacement Adjustments _____________

       // If on a narrow screen, consider moving the photo down to after the next paragraph if the paragraph 
       // would have floated next to the photo had the screen been wider.  
       // This prevents photos from apearing before the texts that introduce them.
       if( !isNarrowScreen ){return};
       if( originalWidth == "100%"){return}
       if( float=="left"){return} // part of a pair of photos to appear side-by-side.  By convention, isolated photos are not to float left.
       e = element.previousElementSibling;
       if( e.tagName.toLowerCase()=="span" && e.classList.contains("photo") && !e.dataset.moved){return}  // part of pair of photos
       e = element.nextElementSibling;
      
       if ( e && e.tagName ) // there is more of the contentDiv below the <photo-> element.
       {
         if( e && e.tagName && e.tagName.toLowerCase()=="p")  // if there is a next element after the photo and it is a <p>, move photo down
         { e.after(element);  // Moves photo below next paragraph.
           element.dataset.moved=true; 
           return;
         }; 

         if( ["h1", "h2", "h3"].includes(e.tagName.toLowerCase()) // If there is <p> below and <hx>, move photo below <p>
             && e.nextElementSibling
             && e.nextElementSibling.tagName
             && e.nextElementSibling.tagName.toLowerCase()=="p")
         { e.nextElementSibling.after(element);   // Moves photo below heading & paragraph.
           element.dataset.moved=true 
         };
       }
}








function handlePhotoSettings(photoCount)
{
  var options= `<option value=true  ${KenBurnsOn ? "selected" : ""         }>ON</option>
                <option value=false ${KenBurnsOn ? ""         : "selected" }>OFF</option>`
  var html=
  `<h3>Photo Movement</h3>
  <select id="spd${photoCount}" style="float:right" onchange="handlePhotoMovement(event)">${options}</select>
  <br><br>
  <a style="float:right; color: white"  href="javascript:;" onclick="event.target.parentNode.remove()">Cancel</a>
  <br class="clear"><hr>
  Not all photos move. Turning this feature ON may not cause this particular photo to move.  This setting controls all photos that do move.
  <br>
  `


  var photoDiv = window.document.getElementById("pControl_" + photoCount).parentNode;
  var kbDiv = document.createElement("div");
  photoDiv.appendChild(kbDiv); 
  kbDiv.className = "settings";
  kbDiv.style="display:block; border-width:3px; margin:2px; padding:1em; position:absolute; right:0; top:0; max-width:25em"; 
  kbDiv.innerHTML=html;
  return;
}



function handlePhotoMovement( event )
{
  var selector = event.target;
  KenBurnsOn = booleanFromStringOrBoolean( selector.value );
  selector.parentNode.remove();
}

function booleanFromStringOrBoolean( b )
{
  if ( (typeof b) == "boolean"){return b};
  b = (b == "true");
  return b;
}



function overlaysAsString(overlays)
{
  if (overlays == undefined){return "no overlays"}
  var s="";
  for (var jj=0; jj < overlays.length; jj++) {s = "[" +overlays[jj] + "]" + ( jj==0 ? "" : " &nbsp; " + s)}
 return(s);
}




function getPhotoOverlays(photo, photoCount, tagOverlay, maxButtonWidth)
{
  var overlays=photo.overlays;
  var selectedOverlay=photo.selectedOverlay;  // This is undefined unless only one of the overlays is to be shown.  See function photoReuse.
      selectedOverlay = selectedOverlay || tagOverlay;
  var showAll = !selectedOverlay;
  var buttons="";
  var images="";
  var fileNameBase;
  var fileName;
  var img;

                                 // Below, CSS="pointer-events: none" causes clicks to pass through the overlay to the underlying photo.
                                 // So if you right-mouse and pick save, the primary image is saved and not the overlay.
  var imgStyle =  `width: 100%; border-style: none; display: ${showAll ? "none" : "block"}; 
                   position: absolute; top: 0px; left: 0px; opacity: ${photo.overlayOpacity}; pointer-events: none;`;
  var buttonStyle = `max-width: 100px`;                                                             

  if ( overlays === undefined || !overlays ){ return ["",""] };  // No overlays.  Get out.

  fileNameBase= photo.src.split('.')[0];  // gets part of file name before the period.
  firstOverlayIndex = photoOverlayCount + 1;

  
  for ( let i=0; i<overlays.length; i++)  // Create <img>s and buttons for all relevant overlays
  {
    if( showAll || overlays[i]==selectedOverlay )
    {
      photoOverlayCount++;
      fileName = fileNameBase + "_" + (i+1) + ".png";   // Overlay files must be .png to be transparent.
      img = `<img id="OV_${photoOverlayCount}" class="photo" style="${imgStyle}" src="../${VERSION}/photos/${fileName}">`;  // OVERLAY IMAGE
      images = images + img;

      if ( showAll ) // if showing all, create the buttons.  if showing only one overlay, buttons are not needed.
      {
        buttons =   buttons +
                      `<button type="button" class="photo" id="OVButton_${photoOverlayCount}"                        // OVERLAY BUTTON
                               style="max-width: ${maxButtonWidth}px"
                               onClick="overlayButton('${photo.tag}',${firstOverlayIndex}, ${photoOverlayCount})"> 
                        ${overlays[i]}
                      </button>`;
      }
    }
  }

  if ( showAll )  // Then add special buttons after the overlay buttons.
  {
     buttons =  buttons 
             + `<button type="button" class="photo" 
                 onClick="overlayButton('${photo.tag}',${firstOverlayIndex}, 'clear')">Clear All</button>`           // CLEAR-ALL BUTTON

             + `<button type="button" class="photo" 
                 onClick="overlayButton('${photo.tag}',${firstOverlayIndex}, 'run')">Run</button>`                   // RUN BUTTON

             + `<img id="speed_${photoOverlayCount}"  style="width:2em; float:right" 
                     src="../${VERSION}/icons/settings.png" width="150em" onclick="setOverlaySpeed(${photoCount})">` // SETTINGS ICON
             ;

    photo.timeout = setTimeout( cycleOverlays, 1000,  photo.tag, firstOverlayIndex, firstOverlayIndex );
  }

  return [images, buttons];
}



function overlayButton(photoName, firstOverlayIndex, selectedOverlayIndex)  // Used on button click to turn on a particular overlay and turn off the others
{
  var photo = PHOTOS[photoName];
  var lastOverlayIndex  = firstOverlayIndex +  photo.overlays.length -1;

  if ( photo.timeout ){ clearTimeout( photo.timeout) };
  for (let i=firstOverlayIndex; i<=lastOverlayIndex; i++)
  {
     document.getElementById("OV_" + i).style.display="none";
     document.getElementById("OVButton_" + i).style.color=css("contentLinkColor");
  }

  if ( selectedOverlayIndex=="clear" ) { return };
  if ( selectedOverlayIndex=="run" ) 
  { 
    if ( overlayTransSpeed==0 ){ overlayTransSpeed = 3 };
    return cycleOverlays( photoName, firstOverlayIndex, firstOverlayIndex) 
  };
  document.getElementById("OV_" + selectedOverlayIndex).style.display="block";  // display as a block (not BLOCKing the display)
  document.getElementById("OVButton_" + selectedOverlayIndex).style.color=css("photoButtonHilight");
}



function cycleOverlays( photoName, firstOverlayIndex, selectedOverlayIndex )
{
  if( document.getElementById("OV_" + firstOverlayIndex)==null){return};
  var photo = PHOTOS[photoName];
  var lastOverlayIndex  = firstOverlayIndex +  photo.overlays.length -1;
  var selectedOverlayIndex = (selectedOverlayIndex <= lastOverlayIndex) ? selectedOverlayIndex : firstOverlayIndex;

  if ( photo.timeout ){ clearTimeout( photo.timeout) };
  for (let i=firstOverlayIndex; i<=lastOverlayIndex; i++)
  {
     document.getElementById("OV_" + i).style.display="none";
     document.getElementById("OVButton_" + i).style.color=css("contentLinkColor");
  }

  document.getElementById("OV_" + selectedOverlayIndex).style.display="block";  // display as a block (not BLOCKing the display)
  document.getElementById("OVButton_" + selectedOverlayIndex).style.color=css("photoButtonHilight");
  if ( overlayTransSpeed == 0 ) return;
  photo.timeout = setTimeout( cycleOverlays, photoTransSpeed(overlayTransSpeed),  photoName, firstOverlayIndex, selectedOverlayIndex+1 );
}





function setOverlaySpeed(photoCount)
{
  // There will be 8 speeds. 0 means off.  positive numbers are delay times in milliseconds
  // speeds increments are geometric
  var speedNames = [ "fastest", "fast", "medium fast", "medium", "medium slow", "slow", "slowest" ];
  var options="";
  for (var i=1; i<=7; i++){options= `<option value=${i} ${selected(i)} >${speedNames[i-1]}</option>` + options}
  options = `<option value=0 ${overlayTransSpeed==0? "selected" : ""}>OFF</option>` + options;
  
  var html=
  `<h3>Set Photo Transition Speed</h3>(Controls ALL photos with overlays.)<br><br>
  <select id="spd${photoCount}" style="float:right" onchange="handleoverlayTransSpeed(event)">${options}</select>
  <br><br>
  <a style="float:right; color: white"  href="javascript:;" onclick="event.target.parentNode.remove()">Cancel</a>
  <br>
  `


  var photoDiv = window.document.getElementById("p" + photoCount).parentNode;
  var speedDiv = document.createElement("div");
  photoDiv.appendChild(speedDiv); 
  speedDiv.className = "settings";
  speedDiv.style="display:block; border-width:3px; margin:2px; padding:1em; position:absolute; right:0; bottom:0;  max-width:35em "; 
  speedDiv.innerHTML=html;
  speedDiv.onmouseleave = function() { event.target.remove() };
  return;


  function  selected(i){ return overlayTransSpeed==i ? "selected" : "" }
}

function handleoverlayTransSpeed( event )
{
  var selector = event.target;
  overlayTransSpeed = selector.value;
  selector.parentNode.remove();
}


function photoTransSpeed(i)  
{
  if( i==0 ){  error("photoTransSpeed called with 0"); return 0 };  //special case meaning OFF
  return OSPEED.minDelay*Math.pow(OSPEED.powerFactor,i-1)
}


// ---------------------------------------------------------------------
// -------------------  KenBurns Movement Functions --------------------

function KenBurns_1()  // Start Ken Burns movement on photos that move.
{
  var div;
  if (photoCount==0) {return};
  for ( let p = 1; p <= photoCount; p++)
  {
  div = window.document.getElementById("p" + p);
  if ( (div==null) ){ error("null in KenBurns_1. p=" +p); photoCount=p-1; KenBurns_2(); return};
  div.style = `width: ${div.clientWidth}px; height: ${div.clientHeight}px; overflow: hidden; border-style: none`;
  div.originalWidth  = div.clientWidth;
  div.originalHeight = div.clientHeight;
  }
  KenBurns_2();
}

function MakeKenBurnsTransform( t, vDirection, vDivisor, hDirection, hDivisor)
{
  KBTransform[t] = 
    { vDirection: vDirection, vDivisor: vDivisor, hDirection: hDirection, hDivisor: hDivisor,
      vFactor: vDirection/vDivisor, hFactor: hDirection/hDivisor
    } 
}

MakeKenBurnsTransform("C",  -1, 2, -1, 2);
MakeKenBurnsTransform("B",  -1, 1, -1, 2);
MakeKenBurnsTransform("T",   0, 1, -1, 2);
MakeKenBurnsTransform("R",  -1, 2, -1, 1);
MakeKenBurnsTransform("L",  -1, 2,  0, 1);
MakeKenBurnsTransform("BR", -1, 1, -1, 1);
MakeKenBurnsTransform("BL", -1, 1,  0, 1);
MakeKenBurnsTransform("TR",  0, 1, -1, 1);
MakeKenBurnsTransform("TL",  0, 1,  0, 1);


function KenBurns_2() // Called over and over to do the small movements
{
  if (photoCount==0) {return};
  for ( let p = 1; p <= photoCount; p++){photoMotion(p)}
  KBPhotoMoves = KBPhotoMoves + KBphotoMoveDirection;
  if ( KBPhotoMoves < 0   ) {KBphotoMoveDirection =  1; setTimeout(KenBurns_2, 3000); return};
  if ( KBPhotoMoves > KenBurnsIterations ) 
  { 
    KenBurnsMaxCycles--;
    if ( KenBurnsMaxCycles <= 0 ) {return};
    KBphotoMoveDirection = -1; setTimeout(KenBurns_2, 3000); 
    return;
  }
  setTimeout(KenBurns_2, KenBurnsInterval);
}

function photoMotion( p )
{
  if ( !KenBurnsOn ){return};
  var div = window.document.getElementById("p" + p);
  if (div==null ){return};
  var focus = div.dataset.focus;
  if ( focus == undefined ){error("undefined Ken Burns transform"); return};
  if ( focus == "N" ) {return};
  var t = KBTransform[focus];
  if ( t == undefined ){error("Unknown Ken Burns transform for code=" + focus); return};

  var img = document.getElementById("i" + p);
  var percent = (100 + KenBurnsExpansionPercent/KenBurnsIterations*KBPhotoMoves) / 100;
  var newHeight = div.originalHeight  * percent;
  var newWidth  = div.originalWidth   * percent;
  var deltaWidth  = newWidth  - div.originalWidth;
  var deltaHeight = newHeight - div.originalHeight;
  var newTop = deltaHeight * t.vFactor;
  var newLeft = deltaWidth * t.hFactor;
  img.style.height = "" + newHeight + "px";
  img.style.width  = "" + newWidth  + "px";
  img.style.top    = "" + newTop    + "px";
  img.style.left   = "" + newLeft   + "px";
}



function photoMarginAdjust()  // used to move a photo to the left side of the contentDiv if it is on the left of another photo
{
  var div;
  var rect;
  var photoDiv;
  var cutoff = 0 + contentDivPadding + .1*contentDivDisplayWidth;
  var pBefore;
  var pAfter;
  for ( let p = 1; p <= photoCount; p++)
  {
    photoDiv = window.document.getElementById("p" + p);
    if ( photoDiv != null )
    { div = photoDiv.parentNode;
      rect = div.getBoundingClientRect();    
      if (rect.left <  cutoff)
      { 
        div.style.marginLeft = "0px";
        div.style.float="left";
            // The purpose of the  lines below is for the case when photos are
            // side-by-side with space in between.  We need to avoid text being
            // writtenn into that area, so a right margin is added to the left photo.
            // the photo to the right will either be +1 or -1 in the id assigned.
        for ( let pp = 1; pp <= photoCount; pp++)
        {
          if ( p != pp ){ setMarginBetween(photoDiv,  window.document.getElementById("p" + pp) ) }
        }
       }
     }
  }


  function haveVerticalOverlap(r1, r2) // r1 & r2 are rectangles
  {
    return (   ( r1.top >= r2.top & r1.top <= r2.bottom)
             ||( r2.top >= r1.top & r2.top <= r1.bottom)  )
  } // end of embedded function


  function setMarginBetween( leftPhotoDiv, rightPhotoDiv ) // take up all the space between photos so no text between
  {
    if( ! rightPhotoDiv ){return};
    var leftParentDiv  = leftPhotoDiv.parentNode;
    var leftParentRect = leftParentDiv.getBoundingClientRect();  
    var rightParentRect;
    var rightParentDiv = rightPhotoDiv.parentNode;
    var workingWidth = contentDiv.clientWidth-2*parseFloat(window.getComputedStyle(contentDiv, null).getPropertyValue('padding-left'))
    var unusedWidth;
    if ( rightParentDiv   )
    { 
         rightParentRect = rightParentDiv.getBoundingClientRect() 
         if ( haveVerticalOverlap(leftParentRect, rightParentRect) )
         {
            unusedWidth =   workingWidth
                           - ( leftParentRect.right - leftParentRect.left +  1)
                           - ( rightParentRect.right - rightParentRect.left +1) 
                           - 4 ;  // -4 for rounding errors and safety
            leftParentDiv.style.marginRight=( "" + unusedWidth/2 + "px"); 
            rightParentDiv.style.marginLeft=( "" + unusedWidth/2 + "px"); 

            leftParentDiv.style.marginLeft="0px";
            rightParentDiv.style.marginRight="0px";
         }

         // if the left photo is lower than the right, then text is being written to the left of the right photo, pushing the left photo down.
         // we need to add a comfortable vertical margin between that text and the top of the left photo that appears below some or all of it.
         if ( leftParentRect.top > rightParentRect.top ){ leftParentDiv.style.marginTop="1em" }
     }
  } // end of embedded function
}   // end of top function





function useFullScreen() // This function is called from <script> on pages that need to be wide, such as enlarge.html
{
  var contentDiv = document.getElementById("content"); // DO NOT USE GLOBAL CONTENTDEV  !!!!!
  contentDiv.style.paddingLeft  = "0px" ;
  contentDiv.style.paddingRight = "0px";
  forceFullScreen=true;  // just in case page initialization runs late.
}


// ^^^^^^^^^^^^^^^^^^^^^^^^^^^  END PHOTO FUNCTIONS  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^


function elementInElement( childElement,  parentElement )
{
  return parentElement && childElement && parentElement.contains(childElement)
}



//   ========================================================
//   ========           preload Images              =========
//   ========================================================
// Functions for preloading images.  Get them in the cache so pictorial view can load quickly.



function preloadGuideImages()
{
  preloadedImageCache = document.createElement("DIV");  // create a hidden div and stack prefetch images in it
  document.body.appendChild( preloadedImageCache );
  preloadedImageCache.style = 
   `position:absolute; left:0px; top: 0px; 
    width: 300px; height: 300px; overflow: hidden;  
    z-index: -1000; opacity:0`;                        // hide in dark corner

  fetchToolIcons();
  fetchCardImages();
}

function fetchToolIcons()
{
  preloadImage( `${URLBase}${VERSION}/icons/audioOn.png` ); // audio has two icons.  This covers the extra one.
  for (let i=0;  i<tbIcons.length; i++)
  {
    preloadImage( `${URLBase}${VERSION}/icons/${tbIcons[i].icon}.png` )
  }
}


function fetchCardImages()
{ 
  if ( showEditorsVersion ){ return };  // do not preload the card images when doing a text-only page.
                                // Otherwise, a selectAll copy and paste into MSWord will copy the images
  var str;
  for (let i=1; i<allSubtopics.length; i++)
  {
    str = allSubtopics[i].cardPhoto;
    if ( str != "")
    {
      if ( str.search(/\./) < 0 )  { str = str + ".jpg" };  // if no "." in file name, add .jpg
      preloadImage( `${URLBase}${VERSION}/photos/cards/${str}`);
    }
  }
}


function preloadImage() 
{  
    var img;
    for (let i=0; i<arguments.length; i++)
    {
        img = new Image();
        img.src = arguments[i];
        img.style = "position: absolute; left:0px; top:0px";
        preloadedImageCache.appendChild(img);
    }
}


// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^  END PRELOAD IMAGES  ^^^^^^^^^^^^^^^^^^^^




// ========================================================================================
// ================================== DPHOTO-TAG FUNCTIONS  =============================
// ========================================================================================


function ccb4dphotoTag( element, calledAfterWait )  // custon callback for dphoto tag.  Display photo at new (lower) location
{
      var photoElement;
      var positionParent;
      var key;
      var refText =  element.innerHTML || element.textContent;

      if (mustWait( "ccb4dphotoTag", element, refText )) { return };


      if ( !isNarrowScreen )  // then photo stays where originally placed.  Hope to float next to relevant text, not be above.
      {
         element.remove();
         return;
      }


      // Have narrow screen.  photos from <photo-> tag will be show at full screen width.
      // we want the photo after relevant text.  So place at point of <dphoto-> tag
      // but if the <dphoto-> tag is in a <p>, place after the <p>

      key =  getLookupKey( element );
      photoId = placedPhotos[key];
      if (photoId && (photoId.length > 0) )
      {  // we have a good id for a photo to move
         photoElement = document.getElementById(photoId).parentNode;
         positionParent = element.parentNode;
         if ( positionParent.tagName == "P" )
         {  // <dphoto-> is in a paragraph. Move photo after the paragraph.
            positionParent.after(photoElement);
         }
         else
         {  // <dphoto-> is not in a paragraph.  Move the photo to the point of <dphoto->
            element.after(photoElement);
         }
         element.remove();  // get rid of the <dphoto-> element.
      }
      else
      {  // ERROR.  No photo to move
         element.innerHTML = `<span style="color:red; ">PHOTO PLACEMENT ERROR with "dphoto" tag. key=${key}</span>`;
      }
}

// ^^^^^^^^^^^^^^^^^^^^^^^^^^^  END DPHOTO-TAG FUNCTIONS  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^





// ========================================================================================
// ================================== CLEAR-TAG FUNCTIONS  =============================
// ========================================================================================

//                     The purpose of the <clear-> tag is to force whatever comes after
//                     to be below any objects that might be floating to the left or right.
//                     For <clear->BlawBlaw</clear->, BlawBlaw is not used



function ccb4clearTag( element )  // custon callback for clear tag
{
      var newContent = `<div style="clear: both; width:${contentDivDisplayWidth}px; 
                             height:1px; background-color: pink; margin:0px;"></div>`

      element.innerHTML= newContent;
}


// ^^^^^^^^^^^^^^^^^^^^^^^^^^^  END CLEAR-TAG FUNCTIONS  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^



// ========================================================================================
// ================================== RED-TAG FUNCTIONS  =============================
// ========================================================================================

//                     The purpose of the <red-> tag is to show text in red



function ccb4redTag( element )  // custon callback for gloss tag
{
      var text =  element.innerText || element.textContent;

      if (mustWait( "ccb4redTag", element, text )) { return };
               
      element.innerHTML= `<span style="color:red">${element.innerHTML}</span>`;
}



// ^^^^^^^^^^^^^^^^^^^^^^^^^^^  END RED-TAG FUNCTIONS  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^






// ========================================================================================
// ================================== EVAL-TAG FUNCTIONS  =============================
// ========================================================================================





function ccb4evalTag( element )  // custon callback for eval tag
{
      var text =  element.innerHTML || element.innerText || element.textContent;

      if (mustWait( "ccb4evalTag", element, text )) { return };

      var newContent = eval(text);
      element.innerHTML = newContent;
}


// ^^^^^^^^^^^^^^^^^^^^^^^^^^^  END EVAL-TAG FUNCTIONS  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^








// ========================================================================================
// ================================== GLOSSARY-TAG FUNCTIONS  =============================
// ========================================================================================

function glossary( word, definition, comment )
{
  var key = getCanonicalKey( word );  // lower case, etc.
  glossaryEntries[ key ]={ key: key, 
                          word: fixSpecialCharacters( word ), 
                    definition: fixSpecialCharacters( definition ), 
                       comment: fixSpecialCharacters( comment )};
}





function ccb4glossTag( element )  // custon callback for gloss tag
{
      var glossText =  element.innerText || element.textContent;
      if (mustWait( "ccb4glossTag", element, glossText )) { return };
                 // below, you can have a key= or ref= or word= in the tag, or just use the text as the keey
      var key = getLookupKey( element );
      var gloss = getGlossaryEntry(key);
      var newURL = url4jumpTo("glossaryItem.html", true,"",`?w=${encodeURIComponent(gloss.key), gloss.word}`);

//  <a href='glossaryItem.html?w=${encodeURIComponent(gloss.key)},B=true'>${glossText}</a></span>`
      var innerHTML=  gloss ? 
          `<span class='linkG'> 
             <a href="${newURL}">${glossText}</a></span>`
          : `<b style='color: red'>[TERM NEEDS DEFINITION]  ${key} </b>`;
      replaceElement( element, "span", innerHTML )
}



function getGlossaryEntry( word )  // word might be in plural form.  Find singular.  ** ENGLISH SPECIFIC **
{ return getKeyEntry( glossaryEntries, word )}


function getReferenceEntry( key )  // key might be in plural form.  Find singular.  ** ENGLISH SPECIFIC **
{ return getKeyEntry( popUpEntries, getCanonicalKey( key ) )}


function getKeyEntry( keyObject, key )  // word might be in plural form.  Find singular.  ** ENGLISH SPECIFIC **
{ 
   return     tryVariant(keyObject, key, "",    "" )  // no change
           || tryVariant(keyObject, key, "s",   "" )
           || tryVariant(keyObject, key, "es",  "" )
           || tryVariant(keyObject, key, "ies", "y")
}


function tryVariant( keyObject, key, oldSuffix, newSuffix)
{
  if ( newSuffix == oldSuffix ) { return keyObject[key] }

  if( key.slice(-oldSuffix.length) == oldSuffix ) 
  { return keyObject[key.slice(0, key.length-oldSuffix.length) + newSuffix]   }

  return undefined;
}



// ^^^^^^^^^^^^^^^^^^^^^^^^^^^  END GLOSSARY-TAG FUNCTIONS  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^


function getLookupKey( element )
{
   var key;
   key =    element.getAttribute("key") 
         || element.getAttribute("ref") 
         || element.getAttribute("word") 
         || element.innerText 
         || element.textContent;

   return key ? getCanonicalKey( key ) : undefined;
}

function getCanonicalKey( key )
{  return  fixSpecialCharacters( key ).toLowerCase().replace("/ /g", "_")}  // replace all spaces with underbars and convert to lower case







// ========================================================================================
// ================================== REF-TAG FUNCTIONS  =============================
// ========================================================================================


function ccb4refTag( element )  // custon callback for ref tag
{
      var refText =  element.innerHTML || element.textContent;
      if (mustWait( "ccb4refTag", element, refText )) { return };

                 // below, you can have a key= or ref= or word= in the tag, or just use the text
      var key =  getLookupKey( element );

      if ( getGlossaryEntry(key)       ){ return ccb4glossTag(  element ) }
      if ( getReferenceEntry(key)      ){ return ccb4popupTag(  element ) }
      if ( subtopicNumberFromHref(key) ){ return ccb4topicTag( element ) } 
      else                              { return ccb4iouTag(    element ) }
}




// ^^^^^^^^^^^^^^^^^^^^^^^^^^^  END REF-TAG FUNCTIONS  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^







// ========================================================================================
// ================================== POP-UP-TAG FUNCTIONS  =============================
// ========================================================================================

// Register a popup. Called from popUp.js
function popUp( key, type, arg3, arg4, arg5 )
{     // this function may be called several ways
      // popUp( key, "file" )  // refers to a file whose name is the same as key + .httml
      // popUp( key, "file", fileName )
      // popUp( key, "local", title, HTML_text )
      // popUp( key, "topic", fileName )  // fileMame must be the file for a subtopic in the outline
      // popUp( key, "external", title, fileName )
      // popUp( key, "eval", title, expression )  // evaluation of the expression yields the HTML text
      // popUp( key, "glossary", glossaryKey )  // key is a substitute name for the glossary-entry key


  var title = "";
  var localHTML = "";
  var fileSrc = "";
  var originalKey = key;

  key = getCanonicalKey( key );

  if( type=="file" && subtopicNumberFromHref(key)){type = "topic"; }  // catch refs to files that are known to be topics.

  switch ( type )
  {
    case "local" :
      title =  fixSpecialCharacters( arg3 );
      localHTML = fixSpecialCharacters( arg4 ); 
      popUpEntries[ key ]={ key: key, type: "local", title: title, localHTML: localHTML, navTitle: title } ;
      break;
    case "file" :
      fileSrc = arg3;
      popUpEntries[ key ]={ key: key, 
                           type: "file", 
                        fileSrc: (fileSrc || originalKey), 
                       navTitle: fixSpecialCharacters( arg4 ) } ;
      break;
    case "topic" :
      fileSrc = arg3;
      popUpEntries[ key ]={ key: key, type: "topic", fileSrc: (fileSrc || originalKey), 
           navTitle: allSubtopics[subtopicNumberFromHref( fileSrc )].navTitle} ;
      break;
    case "external" :
      title  =  fixSpecialCharacters( arg3 );
      fileSrc = arg4;
      navTitle = fixSpecialCharacters( arg5 )
      popUpEntries[ key ]={ key: key, type: "external", title: title, fileSrc: fileSrc, navTitle: navTitle } ;
      break;
    case "eval" :
      title =  fixSpecialCharacters( arg3 );
      navTitle = fixSpecialCharacters( arg5 )
      popUpEntries[ key ]={ key: key, type: "eval", title: title, expression: arg4 , navTitle: navTitle} ;
      break;
    case "glossary" :
      popUpEntries[ key ]={ key: key, type: "glossary", gKey: arg3, navTitle:originalKey } ;
      break;


    default:
      error("In popUp function of guide.js with 'type' error.  type=" + type + " key=" + key);
  } 
}



function insertLocalPopup( key )
{ return "<h2>" +  getReferenceEntry( key ).title + "</h2>" +  getReferenceEntry( key ).localHTML }






function ccb4popupTag( element )  // custon callback for pop-up tag
{
      var text =  element.innerHTML || element.textContent;

      if (mustWait( "ccb4popupTag", element, text )) { return };

      var src;
      var href;
      var key  =  getLookupKey( element );
      var newHTML;
      var newURL;
      var pItem = getReferenceEntry(key);
      if ( pItem == undefined ) // then there is an error.  The key provided is not a key to a popup.
      {
            error( "Popup tag error.  Unknown key = " + key);
            newHTML=   
              `<span class="linkP">
                 <a href="#!">${text} <b>[ERROR: "${key}" is not defined as a popup key.]</b></a>
               </span>` ;
      }
      else
      {

        newURL =  url4ref( key, element );
        if ( newURL == "" )
        {
            error("In ccb4popupTag, 'type' error");
            text = text + "[ERROR.  Bad type = " + pItem.type + " ]";
        }
        href = `href="${newURL}"`;
        newHTML=   
           `<span class="linkP"><a ${href}>${text}</a></span>` ;
      }
     
      replaceElement( element, "span",  newHTML) ;

}

function url4ref( key, element )  // element only used when called from ccb4popupTag.  element is the <popup-> or <ref-> tag.
                                  // Wrap references to this function in double quotes as in
                                  // var x = `href="${url4ref(k,e)}"`;
{
        var pItem = getReferenceEntry(key);
        var params = "";
        var newURL;
        var navTitle = "missing nav title";

        switch ( pItem.type )
        {
          case "local":
            src =  "showMore.html";
            params = addParam("", "w", key);
            navTitle = pItem.navTitle;
            break;
          case "file" :
                     // User might have used a shorter form of the file name.
            src = pItem.fileSrc; 
            if ( src.indexOf(".") < 0 ){ src = src + ".html" };
            navTitle = pItem.navTitle;
            break;
          case "topic" : 
            return ccb4topicTag( element );  // not handled here!
            navTitle = pItem.title;
            break;
          case "external" :
            src =  "external.html";
            params = addParam("", "w", key);
            navTitle = pItem.navTtitle;
            break;
          case "eval":
            src =  "showMore.html";
            params = addParam("", "w", key);
            navTitle = pItem.navTtitle;
            break;
          case "glossary":
            src = "glossaryItem.html";
            params = addParam("", "w", pItem.gKey);
            navTitle = "Glossary: " + pItem.word;
            break;
          default:
            return "";
        } 
        newURL = url4jumpTo(src, true, "",  params, navTitle);
        return newURL;
}


function getNavTitle( keyOrFile)
{
        var answer;
        var i;
        var pItem;
        if( typeof keyOrFile == "number" ){ answer = allSubtopics[keyOrFile].text[language] }
        else
        {
          var pItem = getReferenceEntry(keyOrFile);
          if ( pItem )
          {answer = pItem.navTitle}
          else
          {
             i = subtopicNumberFromHref(getFileNameFromUrl(keyOrFile));
             answer = i ? allSubtopics[i].text[language] : "NoNavTitleFound";
          }
        }
        return answer;
}





// ^^^^^^^^^^^^^^^^^^^^^^^^^^^  END POP-UP-TAG FUNCTIONS  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^






// ========================================================================================
// ================================== TOPIC-TAG FUNCTIONS  =============================
// ========================================================================================

            // <topic-tag>s are used to make links to subtopics in the outline for the website.
            // The ref property is given the name (index key) of a subtopic
            // eg: <topic-tag ref="welcome">Go to the Welcome Page</topic-tag>




function ccb4topicTag( element )  // custon callback for topic tag
{
   // This might be called directly by a <topic-tag> tag or indirectly by a <ref-> tag
      var text =  element.innerText || element.textContent;
      if (mustWait( "ccb4topicTag", element, text )) { return };
      var errorMsg = "";
      var href;
      var pItem;
      var anchor;
      var topicRef;
      var src;
      var newURL;

      var key = element.getAttribute("ref") || element.getAttribute("key") || element.getAttribute("word") || text;
      // if this is a key from a <ref-> tag, we must look up the associated file name.
      // if this is a key from a <topic-tag>, then the key itself is the file name associated with the topic.
      switch (element.nodeName.toLowerCase() )
      {
        case "ref-" :
        case "ref-tag" :
           if ( subtopicNumberFromHref(key) )
           {
             topicRef = key;
             break;
           }
           // ELSE fall through
        case "popup-tag" :                    // should never happen
        case "popup-"    :
           pItem = getReferenceEntry( key );
           if ( pItem )
            { topicRef = pItem.fileSrc }
            else
            { topicRef="error" }
           break;
        case "topic-tag" :
        case "topic-"    :
           topicRef = key;
           break;
        default :
           error("in ccb4topicTag with bad element type=" + element.nodeName.toLowerCase() );
           break;
      }

      sTopicNum = subtopicNumberFromHref( topicRef );
      if ( !sTopicNum  )
      { errorMsg = "<b>[LINK NEEDS REFERENCE]</b>" ;
        href= "href='#'";
      }
      else
      { 
        anchor = topicRef.split("#")[1];  // text after a #.  so file.html#anc => anc
        newURL = anchor ? url4jumpTo(sTopicNum,  true, anchor, "", allSubtopics[sTopicNum].title) 
                        :  url4jumpTo(sTopicNum, true, "",     "", allSubtopics[sTopicNum].title);
        href = `href="${newURL}"`;
      }

      replaceElement( element, "span",  
                      `<span class="linkT"><a ${href}>${text}</a><span>${errorMsg}`) ;
}


// ^^^^^^^^^^^^^^^^^^^^^^^^^^^  END TOPIC-TAG FUNCTIONS  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^






// ========================================================================================
// ================================== IOU-TAG FUNCTIONS  =============================
// ========================================================================================

            // <iou-tag>s are used to mark places where links need to be made.
            // These are to be replaced later with links, but we may not know what tyoe of link to use initially



function ccb4iouTag( element )  // custon callback for topic tag
{
      var text =  element.innerText || element.textContent;
      var key  =  getLookupKey( element );
      if (mustWait( "ccb4iouTag", element, text )) { return };

      element.innerHTML= `<span style="background-color: yellow;">${text}</span>` ;
}


// ^^^^^^^^^^^^^^^^^^^^^^^^^^^  END IOU-TAG FUNCTIONS  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^





// ========================================================================================
// ================================== ROUTE-TAG FUNCTIONS  ============================= route tag
// ========================================================================================

            // <route-tag>s are used to mark text about how visitors are to move through the site.
            // Their content only appears when on a subtopic page and not on dead-end pages.

            // The route text is moved to the side bar on wide screens.
            // Text inside {} brackets is used only in sidebars.
            // Text inside [] brackets is used only without sidebars.



function ccb4routeTag( element )  // custon callback for route tag
{
                                          // <route-> will be used on most pages with a point on the floor plan.
                                          // Depending on screen width, the fp may be included in the routing area.
                                          // This function has to sort out the location of the fp.


      var text =  element.innerHTML || element.textContent;  // text is the text between <route-> and </route-> tags.
      var border =  "border-style:solid; border-width:1px; border-color:#999999";
      var onclick = `onclick='turnOffRoute()'`;
      var divId;
      var trElement;
      var fpElement = document.getElementById("floorPlan");  // the floorplan element, if it exists
      var divWidth;
      var spacerElement;
      var fpHTML = "";
      var routeTopDiv;


      // _____ Reject non-topic pages
      if ( onAuxPage && currentHref!="1TOPICS")  // 1TOPICS is used on DEVELOPERS PAGE to dump all topic files for editing.
        { element.outerHTML=""; return }; 


      //  _____ Show button or full routing info ___
      if ( ! showRouteInfo )
      {
         //  SHOW BUTTON ONLY

          if (haveRouteInfo)
          {
             element.outerHTML =""; // if route info already shown at top of page, do not show a second button at bottome
             return;
          }
          else  // in highest route tag on page.
          {
             routeTopDiv = document.getElementById("routeTop");

             if ( routeTopDiv ) // The route div already exists, probably in the sidebar.  Stick new infor into it
                                // The floor plan area should already exist as well.
             {
                routeTopDiv.innerHTML = 
                 `<div class='tight'  style='position: relative; overflow: hidden; float: left; '>
                     <button class='fpButton' onclick='javascript:swapRouteOrButtonStates()'>${lingua("routeButton")}</button>
                  </div>`;
                routeTopDiv.style="float:left";
                element.outerHTML =""; // get rid of <route-> element, the route infor has moved to the sidebar
             }
             else
             {
               if ( !fpElement ) // if have button but no fp yet, put fp above button
               { 
                 fpHTML = `<div id="floorPlan" style="float: left; width:100%">Replace<br>Replace</div>`;
               };

               element.innerHTML = 
                 `${fpHTML}<div class='tight'  id='routeTop' style='position: relative; overflow: hidden; float: left; '>
                     <button class='fpButton' onclick='javascript:swapRouteOrButtonStates()'>${lingua("routeButton")}</button>
                  </div>`;

               element.outerHTML = 
                 `${fpHTML}<div class='tight'  id='routeTop' style='position: relative; overflow: hidden; float: left; '>
                      <button class='fpButton' onclick='javascript:swapRouteOrButtonStates()'>${lingua("routeButton")}</button>
                 </div><div style="clear: both"></div>`;
             }
             haveRouteInfo = true;
             drawFloorPlan();
             return;
          }
      };                         // __________ End of Button insertion ______________




      // ___ may need  to wait for things to load ____
      if (mustWait( "ccb4routeTag", element, text )) { return };

      //  _____ Make the X control for closing the routing display area ______
      xControl = `<div ${onclick} style="position:absolute; top:0; right:0;  cursor: pointer; font-size: 150%; ${border}">X</div>`;
                  // Make sure there is enough padding of the parent div so the X (control to close) is not overwritten

      // ___ Replace the <route-> tag with display of routing information, 
      //     or with nothing if the routing info goes to the sidebar ____
      //
      //          For narrow screens, the floorplan goes above the routing info box.
      //          For medium screens, the floorplan goes inside the routing box
      //          For wide screens,   the floorplan goes at the top of the sidebar and the routing just below, and at botttom
      //
      divId = haveRouteInfo ? "routeBottom" : "routeTop" ;  
      if( isWideScreen )  
      {                      // have wide page with sidebar.  
                             // The route tags evaluate to blanks and their information is placed in the sidebar
         element.remove();
         element = document.getElementById(divId );  // placeholder <div> was placed on sidebar when sidebar created
         element.style.width="100%";
      }
      text = (isNarrowScreen ? "&nbsp;<br>": "") + adjustRouteText( text, widthCode );
      divWidth = getInnerWidth(element);
      element.outerHTML= 
           `<div id=${divId} style="position:relative; clear:both; overflow: hidden; width:${divWidth}px; background-color: ${css("routeBGColor")}; 
                        color: ${css("routeColor")}; padding: ${2*fontWidth}px; font-size: 85%; ${border}">
              ${xControl}
              ${text}
              <div style="clear:both; overflow:hidden; height:1px">&nbsp;</div>
            </div><br>` ;
      // ___ At this point, the routing <div> is displayed.  But without includding the floorplan

      // Send the lower routing info to the bottom of the sidebar
      if ( haveRouteInfo && isWideScreen ){ setTimeout(sendToBottom, 2000, "routeBottom")} 

     
      if ( !haveRouteInfo )  // then this is the first/top <route-> on the page.  We might stick the floorplan in it.
      { 
        if (!isWideScreen)  // Then have medium or narrow screen.  floorplan goes inside top routing area.
        {
          trElement = document.getElementById("routeTop");
          if ( fpElement ){fpElement.remove()}; // remove any existing floorplan rendition to put a new one here, properly sized.
          fpElement = document.createElement('div');
          fpElement.id = "floorPlan";

          if (isNarrowScreen)
          {
            trElement.before( fpElement );
            spacerElement = document.createElement('div');
            spacerElement.style="clear:both; height:1px;";
            trElement.before( spacerElement);
            divWidth =  getInnerWidth(contentDiv);

            fpElement.style.marginTop="0.5em";
            fpElement.style.float="none";
          }
          else  // medium width case
          {
            trElement.prepend( fpElement );
            divWidth = getInnerWidth(trElement)*0.6;
          }

            // common for narrow and medium screens
          trElement.style.marginTop="1em";
          fpElement.style.float="left";
          if ( mapMode ) 
          { 
            fpElement.style.borderStyle="solid";
            fpElement.style.borderWidth="2px";
            fpElement.style.borderColor="black";
            fpElement.style.width="" + (divWidth+4) + "px";
            fpElement.style.marginRight="10px"; 
            fpElement.style.backgroundColor = css("routeBGColor");
            fpElement.style.color = css("routeColor");
          }

          drawFloorPlan(divWidth);  // Draw (or redraw) floorplan in new area with new size
        }
        else  // wide screen case.  fp goes in side bar
        { 
          fpElement.style.float="left"; 
          //if ( mapMode ) 
          //{
          //  fpElement.style.borderStyle="solid";
          //  fpElement.style.borderWidth="2px";
          //  fpElement.style.borderColor="black";
          //  fpElement.style.width="" + (sideBarDiv.clientWidth-window.getComputedStyle(sideBarDiv).paddingLeft*2) + "px";
          //}
        }

      }

      haveRouteInfo=true;
}

function adjustRouteText(text, letter)   // This function takes a text that can include embedded {abc optional text}
                                         // The optional text is included if letter is in the code ^ after the {.
                                         // used here for n=narrow, m=medium and w=wide
{
    let result = text.replace(/\{([^{}\s]+)\s([^{}]*)\}/g, (match, codes, content) => {
        return codes.includes(letter) ? content : '';
    });

    // Collapse multiple spaces and trim
    result = result.replace(/\s{2,}/g, ' ').trim();

    return result;
}




function turnOffRoute(){ jumpToPopup( "guide_XRoute" ) }




// ^^^^^^^^^^^^^^^^^^^^^^^^^^^  END ROUTE-TAG FUNCTIONS  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^










function linkNextTopic() // returns a div element with a link to the next topic
{
  var aHref;
  var divElement;

  aHref = ahrefForSubtopic(allSubtopics[(currentSubtopic==allSubtopics.length-1) ? 1 : currentSubtopic + 1]);
  divElement = document.createElement("div");
  divElement.style = 'float: right; max-width: 60%; clear:both'
  divElement.innerHTML = `<br>${lingua("NextTopic")}: ${aHref}`
  return divElement;
}









//   ============================================================
//   ========            Draw the Outline               =========
//   ============================================================

//  Regarding  the table used to present the outline, the columns are as follows:
// | 1 | 2  |  3 |  4 |  5 | 6 |           7           |
// | > |  [Top]  |Top Text............................ |  [__] represents a file folder icon
// |   |    | [Topic] |Topic Text (no UR topic)....... |
// |   |    |    |    |    |subtopic Text (no UR)..... |
// |   |    | [urTop] |Ur Topic Text.................. |
// |   |    |    | [Topic] |Topic text (under ur)..... |
// |   |    |    |    |    |   |subtopic text under ur |
// | 1 |  2 |  3 |  4 |  5 | 6 |           7           |




function getBreadcrumbPath( forceClosed )
{
  var str;
  var anchorSubtopicIndex;
  var subtopic;
  var text; 
  var homeLink = `<a href='javascript:goHome( event )'>home</a>` + pagePathSeparator;


  if (stOfRecord ){anchorSubtopicIndex = stOfRecord; subtopic =allSubtopics[ anchorSubtopicIndex ]}

  if ( pageTitleOnNavbar )
  {
    if ( isCanterbury )
    {
      // If on the home page,  no breadcrumb path shown
      if ( onHomePage ){ return "" } //  no breadcrumb path shown on home page.

      // If on topicSelect.html, it is like an extension of the home page.
      if ( currentHref=="topicSelect" )
      { return homeLink + sectionSelectHtml() 
                        +  pagePathSeparator + topics[parameterFromURL("i")].longtext[language] }


      // If on an Aux page reached directly from home, there are no topic and subtopic to show.  
      // just home and aux path
      if ( onAuxPage && !stOfRecord )
         { return `<a href='javascript:goHome( event )'>home</a><br>` +  auxStackAsLinks() } 
      

      // _______ For pages reached through subtopic.
      //              path =  home > topic > subtopic (and maybe aux stack)
        // ___home
        str = homeLink

        // ___ topic 
        if ( breadcrumbStyle == 0 ){ } // show nothing for style 0
        else 
        {
        str = str 
             + sectionSelectHtml()
             +  pagePathSeparator;
        }


        // ___subtopic
        text = subtopic.topic.longtext[language];
        str = str 
             + `<a href="javascript:void(0)" 
                   onmouseover= "onTouchOrMouseoverSubtopicLink(event, this, '${text}')"
                   ontouchstart="onTouchOrMouseoverSubtopicLink(event, this, '${text}')">${text}</a>`

             +  pagePathSeparator;
        // ___subtopic
        text = url4jumpTo(subtopic.index)
        str = str + `<a href="${text}">${subtopic.text[language]}</a>`;
        // ___AUX pages.   drill-down sequence
        if (auxStack.length){ str = str + "<br>" + auxStackAsLinks()  };
        return str;
    }
    esle
    {
      if ( stOfRecord ){anchorSubtopicIndex = stOfRecord; subtopic =allSubtopics[ anchorSubtopicIndex ]}
       else { forceClosed = true };
      text =  forceClosed ? "Show Outline" 
                          :  subtopic.topic.longtext[language] + ":&nbsp; " + subtopic.text[language];
      text = text + `&nbsp;&nbsp;<img src='${URLBase}${VERSION}/icons/dropDown.png' style='height: 0.8em'>`
      str = "<a href='javascript:showTopics( event )'>" 
              + text + "</a>";
      return str;
     };
   };
   return "";
};

function sectionSelectHtml()
{
  return  `<a href="javascript:void(0)" 
                   onmouseover= "onTouchOrMouseoverSubtopicLink(event, this, '', showTopicList)"
                   ontouchstart="onTouchOrMouseoverSubtopicLink(event, this, '', showTopicList)">Section Select</a>` 
}


function onTouchOrMouseoverSubtopicLink(event, linkElem, text, fun) // Callback for topic entry link of breadcrumb path - supports touch and mouse.
{                                                                   // Put up drop down (DD) of subtopics.
  var ddElem;
  var hideTimeout;
  var isOpen = true;   // Track state so a mobile user can interact without broken hover loops  
  var isTouch = event.pointerType === 'touch' || event.type === 'touchstart'; // finger vs mouse

  hideDropdownListsEvent(event); // hides any drop downs and calls event.stopPropagation();  

  fun = fun || showSubtopicList;
  ddElem = fun(linkElem, text); // <<<================ Get the Menu ===================

  if (isTouch)     // Mobile/Touch path: Prevent immediate navigation on first tap
  {
    event.preventDefault(); 
    document.addEventListener('touchstart', onTouchOutside, { once: true }); // Attach mobile dismiss listener to tap away on the blank screen
  } 
  else  // Desktop mouse path: 
  {   
    clearTimeout(hideTimeout);
    linkElem.addEventListener('pointerleave', onMouseLeaveLink);
    ddElem.addEventListener('pointerenter', onMouseEnterDD);
    ddElem.addEventListener('pointerleave', onMouseLeaveDD);
  }

  function onMouseLeaveLink() { hideTimeout = setTimeout(discardDDandListeners, 200)  }

  function onMouseEnterDD() { clearTimeout(hideTimeout) }

  function onMouseLeaveDD() { discardDDandListeners() }

  function onTouchOutside(e)        // A second touch inside the drop-down will restart the listener
  {                                 // A second touch on the original link or anywhere else outside the dd will chose all down
    if (ddElem.contains(e.target)) 
    { document.addEventListener('touchstart', onTouchOutside, { once: true }); }
    else  { discardDDandListeners(); }                
  }

  function discardDDandListeners() 
  {
    isOpen = false;
    if (ddElem) { ddElem.remove() 
                  ddElem.removeEventListener('pointerenter', onMouseEnterDD);
                  ddElem.removeEventListener('pointerleave', onMouseLeaveDD); }
    linkElem.removeEventListener('pointerleave', onMouseLeaveLink);
    document.removeEventListener('touchstart', onTouchOutside);
  }
}


function getTopicList( forceClosed )
{
  var localTopFolderOpen = topFolderOpen && ! forceClosed;
  var str =  (currentHref == "home0") ? "" : `<div style='position:absolute; top: 2px; right: 2px'>${xCancel}</div>`;
  var t;
  var len = topics.length;
  str =  str + "<table class='top-aligned-table'>";
  var text = banner[language];
  var action = "href='javascript:topFolderToggle()'";
  var folder = localTopFolderOpen ? openFolder : closedFolder
  row =   `<tr><td></td><td colspan=6><a ${action}>${folder}${text}</a></td></tr>`;  // Top-level folder only
  str = str + row;
  if ( localTopFolderOpen )
  {
    for (let i = 0; i < len; i++) 
            {
              t = topics[i];
              if (t.folderOpen && ( t.superTopic == null || t.superTopic.folderOpen) ) 
              {
                 str = str + getTopicLine( t );
                 str = str + getSubtopicList( t );
              }
              else
              {
                 str = str + getTopicLine( t );
              } ;  
            }
  };
  str = str  // The extra row makes sure all 7 columns takes up some space
        + "<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td>"
        +     "<td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>"
        + "</table>";
  return str;
};

function showSubtopicList( event, topicName )
{
  var topicObj = getTopicByName(topicName);
  var html = `<span style="font-size:150%;"><b>${topicObj.text[language]}</b></span><br>` 
              +  listSubtopicsOfTopic(topicObj, true);
  return showListAsDropDown( event, html );
}




function showTopicList( event, uselessParameter )
{
  var item;
  var selected;
  var newURL;
  var html = `<span style="font-size:150%;"><b>Sections</b></span>` ;
  for(var i=0; i<topics.length; i++)
  { 
    selected = false;
    newURL = url4jumpTo("topicSelect",1,"",`?i=${i}`);
    item = `<div class="hanging" style="padding-bottom: 0.5em">
               <a href="${newURL}">${topics[i].text[language]}</a>
            </div>`
    html = html + (s.selected ? `<i><u>${item}</u></i>` : item)
  }
  return showListAsDropDown( event, html );
}





function showListAsDropDown( event, htmlInDropDown )
{
  okToHideDropdowns=true;
  var newLeft;
  hideDropdownLists();

  var rect=event.getBoundingClientRect();

  var newDiv = document.createElement("div");
  var absoluteTop = rect.bottom + (window.scrollY || document.documentElement.scrollTop);
  var absoluteLeft = rect.left +  (window.scrollX || document.documentElement.scrollLeft);
  var maxWidth = document.documentElement.clientWidth - absoluteLeft;

  newDiv.innerHTML = htmlInDropDown;  // <==== Internal display set here ==========================
  newDiv.id = "temp";
  newDiv.className="dd";  // dd=>"Drop Down".  used only to identify drop-downs.  No CSS.
  newDiv.classList.add("ddStyle");
  newDiv.style.fontSize = `${Math.min(adjustedFontSize, 1.5*nativeFont_EM_inPX)}`;
  document.body.appendChild(newDiv);
  newDiv.style.left=`${absoluteLeft}px`; 
  newDiv.style.top=`${absoluteTop}px`;
  newDiv.style.maxWidth=`${maxWidth}px`;
  var windowScrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  if (newDiv.getBoundingClientRect().right > document.documentElement.clientWidth)
  {  
    newLeft = absoluteLeft - (newDiv.getBoundingClientRect().right - document.documentElement.clientWidth) -10;
    newDiv.style.left=`${newLeft}px`; 
  } 

  if ( newDiv.scrollWidth > newDiv.clientWidth )
  {
    newLeft = document.documentElement.clientWidth - newDiv.scrollWidth -10;
    newDiv.style.left=`${newLeft}px`; 
    newDiv.style.maxWidth="";
    newDiv.style.width=`${newDiv.scrollWidth}px`;
  } 
  return newDiv;
}




function parentFoldersOpen( t )
{
  if (! t.folderOpen ) { return false };
  if ( t.superTopic == null ) { return true };
  return t.superTopic.folderOpen;
}



function getTopicLine( t )
{
  var x;
  var leftPad = !t.folderOpen && t.folderContainsSelectedST ? ">" : "";
  var f1 = "";
  var f2 = "";
  var ahref;    
  var folderIcon = t.folderOpen ? openFolder : closedFolder;
 
  var action =  `href='javascript:toggleTopicFolderOnOutline( ${t.index})'`;
  ahref = `<a ${action}>${folderIcon}${t.text[language]}</a>`;

  switch( t.level )
  {
     case "normal":
         x = `<tr><td>${ leftPad }</td>
                  <td></td>
                  <td colspan=5>${ahref}</td></tr>` ;
         break;

     case "ur":
         x = `<tr><td>${ leftPad }</td>
                  <td></td>
                  <td colspan=5>${ahref}</td></tr>` ;
         break;

     case "sub":
         if( ! t.superTopic.folderOpen ) { return "" };  //  SuperTopic folder is closed, so subfolders do not display.
         x = `<tr><td>${leftPad}</td>
                  <td colspan=2></td>
                  <td colspan=4>${ahref}</td></tr>` ;
         break;
     default:
         error("In getTopicLine with bad t.level = " + t.level + " type=" + (typeof t.level));
  }
  return x; 
};




// | 1 | 2  |  3 |  4 |  5 | 6 |           7           |
// | > |  [Top]  |Top Text............................ |  [__] represents a file folder icon
// |   |    | [Topic] |Topic Text (no UR topic)....... |
// |   |    |    |    |    |subtopic Text (no UR)..... |
// |   |    | [urTop] |Ur Topic Text.................. |
// |   |    |    | [Topic] |Topic text (under ur)..... |
// |   |    |    |    |    |   |subtopic text under ur |
// | 1 |  2 |  3 |  4 |  5 | 6 |           7           |



function getSubtopicList( t )
{
  var str = "";
  var len = t.subtopics.length;
  for (let i = 0; i < len; i++) 
                 {
                   str = str + getSubtopicChoice( t.subtopics[ i ]);
                 }
  return str;
};



function getSubtopicChoice( s )    // s is an object
{
  var str;
  var cls = isCanterbury ? "" : " class='negIndent' ";
  //var  x = ahrefForSubtopic(s);

  var  x = `<div style=" padding-left: 1em; text-indent: -1em; padding-bottom: 0.2em;">${ahrefForSubtopic(s)}</div>`;  // <div> is so second line of text will indent.

  x = !isUrSubtopic(s) ?   `<td colspan=2 ${cls}>${x}</td></tr>` 
                       :   `<td></td><td  ${cls}>${x}</td></tr>` ;
  if (s.selected) {str =  ">&nbsp;"} else {str = " "};  
                       // ">>" is the indicator for the currently selected topic.
  return `<tr><td>${str}</td>
              <td colspan=4></td>` + x;
};




function ahrefForSubtopic(s, text) // s is a subtopic object, not an index.
                                   // text is an optional substitute for s.text[language]
{
  text = text || s.text[language];
  var newURL = url4jumpTo(s.index, false, "", "", s.title);
  var href =  `<a href="${newURL}">${text}</a>`;
  return  href;
};



function toggleTopicFolderOnOutline( tIndex )
{
  var t = topics[tIndex];
  t.folderOpen = !t.folderOpen; 
  displayTopicList();
}

function topFolderToggle()
{
  topFolderOpen = !topFolderOpen;
  displayTopicList();
}



function displayTopicList()
{
  var TL;

  TL = document.getElementById(isCanterbury ? "menu" : "topicList");
  if ( TL  == null || TL == undefined )
  { TL = document.getElementById("menu") || document.getElementById("topicList")}  // hack for page with outline-display confusion

  TL.innerHTML =  getTopicList() ;
  TL.style.display  = "block" ;

  var cdHeight = contentDiv.scrollHeight;      // used to be clientHeight;
  var listHeight = TL.clientHeight;
  if ( cdHeight < listHeight+200 ){ contentDiv.style.minHeight = "" + (listHeight+200) + "px" };
}



// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
//                 END OF FUNCTIONS FOR DRAWING THE OUTLINE
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^




// vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv
//                 ALTERNATIVE FUNCTIONS FOR DRAWING THE OUTLINE (May 2026)
// vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv


function listSubtopicsOfTopic( t, plainJane )  // t is a topic object.  plainJane is Boolean (or undefined) for text only
{
  var str = "";
  var s;
  var item;
  var newText;
  var vSpace = plainJane ? 2 : 6;
  var len = t.subtopics.length;
  for (let i = 0; i < len; i++) 
                 {
                   s = t.subtopics[ i ];
                   newText = s.text[language];
                   if (!plainJane){ newText = newText.replaceAll(" ", "&nbsp;") };

                   item = `<div class="hanging" style="padding-bottom: 0.5em">${ahrefForSubtopic(s, newText)}</div>`
                   str = str + (s.selected ? `<i><u>${item}</u></i>`
                                           : item)
                 }
  return plainJane ? str : `<div class="subtopicsList">${str}<div>`;
};





// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
//                 END ALTERNATIVE FUNCTIONS FOR DRAWING THE OUTLINE
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^





function switchSubtopic( s )  // s is an object, not an index
{
   jumpTo( s.index );
};


function jumpToPopup( popupKey ){ jumpTo("showMore.html", "transitionPage", "",  addParam("", "w", popupKey)) }




function jumpTo( target, deadEnd, anchor, params ) 
{ 
  if (!target){error("In jumpTo with bad target")};
  var i = ahrefParts4jumpTo( target, deadEnd, anchor, params, getNavTitle(target) );
  var parts = linkNotes[i];
dumpObject("JUMPTO parts: ", parts);
  notesForNewPage(i);
  window.location.href = parts.url ;  // causes a new page to load
}


function js4JumpTo( target, deadEnd, anchor, params, navTitle )
{
  var answer;
  var i = ahrefParts4jumpTo( target, deadEnd, anchor, params, navTitle );
  var parts = linkNotes[i];

  answer = parts.js4Jump;  // ????? This will cause problems for aux pages if using aux overlay
  return(answer);
}


function url4jumpTo( target, deadEnd, anchor, params, navTitle ) 
{
  var answer;
  var i = ahrefParts4jumpTo( target, deadEnd, anchor, params, navTitle );
  var parts = linkNotes[i];

  // If we are doing aux overlays and this is an aux, the href in the caller will be for js code to display aux page in the overlay.
  // Otherwise, the href will be to a new page.  But we also add an onclick method to the caller's <a> so that
  // information can be left in sessionStorage. see notesForNewwPage and onPageClose.

  answer =  (parts.isAux && useAuxOverlay) ?  parts.auxOverlayJS : parts.srcPlusOnclick;
  return(answer);
};




function ahrefParts4jumpTo( target, deadEnd, anchor, params, navTitle ) 
{                // target is a file name or the index number of a subtopic to jump to.  
                 // Optional deadEnd indicates jump out of normal subtopic sequence. 
                 //    value could be true, false, undefined=false or "transitionPage"
                 // An anchor (#) is optional
                 // params are optional.  if specified, they are parameters for the url

                 // The url will containe single quotes for file path.  use double quotes
                 // in expressions such as aHref= `href="url4jumpTo('myfile.html',true)"`
  var answer;
  var newURL;
  var newPageType;
  var newStOfRecord = stOfRecord;
  var newAuxNameForStack;
  var js;
  var href;
  var isAux=false;
  var parts={};

  if ( params == undefined ){ params = "" }


  // _______ Get clean target __________
  target = clarifyNumber( target );
  if ( typeof target == "string" )
  {
    if( target == ""  )
    { target = "emptypage"; newPageType="emptypage" }  // There really is an emptypage.html
    else
    {
      target = subtopicNumberFromHref( target ) || target;
    }
  }

  // _____ Use target to assign pagetype, href and establish newStOfRecord _____
  if ( isNaN( target ) )
  {                     // going to a file outside the outline rather than to a subtopic number within the outline
    href = getFileNameFromUrl(target);
    if ( deadEnd != "transitionPage" ){ isAux=true; newPageType="auxNotTopic" } 
     else {newPageType="transition"} // a pseudo subtopic
    if ("home" == href.slice(0,4)){  pageType="home"; isAux=false };
    if ( pageType=="home" ){newStOfRecord=0};  // when jumping from a home page to an AUX, stOfRecord is tossed.
  }
  else
  {                    //  going to subtopic.  target is the numerical index of that subtopic
     s = allSubtopics[target];
     if (deadEnd) {newPageType="auxTopic"; isAux=true }
             else {newPageType="topic"; newStOfRecord = target };

     navTitle = navTitle || s.navTitle;
     href = s.href;
     href = (href == "") ? "emptypage" : href;  // ????? need to send new target if emptypage is used as type "auxTopic"
     if ( href.charAt(0) =="*" )  // then only the English version is available.
       { href = (language == "en") ?  href.substring(1) : "emptypage" }
  }
  href = href.split(".")[0] ;


  // ____ Add anchors as needed ______
  anchor = anchor ? anchor : href.split("#")[1];  // use anchor given or look for text after # in href.  so file.html#anc => anc
  anchor = anchor ? `${anchor}` : "";

  // _____ Calculate full URL ____
  newURL =  URLBase + language + "/" + href + ".html" + params;
  if ( anchor && (anchor != "") ){ newURL = newURL+"#"+anchor };

  if( href == "glossaryItem" )
  {
     navTitle = decodeURIComponent(params.substring(3, params.length))
  }

  linkNotes[linkNotes.length] = parts;
  parts["url"]        = newURL;
  parts["pageType"]   = newPageType;
  parts["stOfRecord"] = newStOfRecord;
  parts["isAux"]      = isAux;
  parts["navTitle"]   = navTitle;
  parts["js4Jump"]   = `newPageJump(${linkNotes.length-1})`
  parts["srcPlusOnclick"] =  newURL + '" "' + ` onclick='notesForNewPage(${linkNotes.length-1})'`;
  parts["auxOverlayJS"] = `javascript:fetchPageToAuxOverlay( '${href}', '${params}', '${anchor}' )`;
  return linkNotes.length-1;
};
// ------------------  end of ahrefParts4jumpTo -------------------------


function newPageJump(linkNoteIndex)
{
  notesForNewPage( linkNoteIndex )
  window.location=nextPageObject.url;
}

function notesForNewPage( linkNoteIndex )
{
  var parts = linkNotes[linkNoteIndex];
  nextPageObject = parts;
}

// ----------------------------------------------------------------------------------------------------------




function onPageClose(event)  // called when user moves to a new page. Handler for the events: beforeunload, unload, pagehide
{
  notification( "ON PAGE CLOSE");
  var newStOfRecord;
  var newAuxStack="";
  var npo = nextPageObject;

  lookParamsToLocalStorage();  // save the look (layout) parameters
  saveHistoryState();  // Save as the current page was, not as the new page is to be.

  if ( npo )
  {
dumpObject("NPO: nextPageObject info. ", npo );

    
    if( npo.isAux )
    {
       newAuxStack = auxStack + (auxStack.length==0 ? "" : auxStackSeparator) + getNextPageNavTitle();
    }

log("STACK: auxStack=" + auxStack + " newAuxStack=" + newAuxStack );

    sessionStorage.setItem( "timeStamp",  Date.now().toString()     );
    sessionStorage.setItem( "pageType",   npo.pageType              );
    sessionStorage.setItem( "stOfRecord", npo.stOfRecord.toString() );
    sessionStorage.setItem( "auxStack",   newAuxStack               );

                    // A decision was made to use sessionStorage for audio.  Not localStorage.
                    // localStorage (shared over all tabs) introduces confusion and playing slightly out of sync
                    // session storage can cause two tabs to play different music at the same time.
                    // Having any tab open on mute makes the user ureponsible to electing to do that.
                    // He will be hearing the other open tab(s) playing.
 
    sessionStorage.setItem( "musicStatus",     musicStatus             );  
    sessionStorage.setItem( "musicTrackIndex", musicTrackIndex         );
    sessionStorage.setItem( "musicPosition",   musicMachine.currentTime); 
  
  }

log("Leaving onPageClose with sesssionStorage=" + sessionStorage 
    +   " timestamp=" + sessionStorage.getItem( "timeStamp")
    +    " pageType=" + sessionStorage.getItem( "pageType" )
    + " stOfReccord=" + sessionStorage.getItem( "stOfRecord" )
    +    " auxStack=" + sessionStorage.getItem( "auxStack" )  );

}




function getNextPageNavTitle()
{
  if (nextPageObject.navTitle && (nextPageObject.navTitle != "")){return nextPageObject.navTitle};
  return getFileNameFromUrl( nextPageObject.url );
};


function saveHistoryState()
{

  window.history.replaceState( { visited: true,
                                 scrollX: window.scrollX, 
                                 scrollY: window.scrollY,
                              stOfRecord: stOfRecord,
                                auxStack: auxStack, 
                                pageType: pageType},
                               "" ); 
}






async function fetchPageToAuxOverlay(href, params, anchor)
{
                      // Used to write a new page into the auxOverlay area
                      // href must be a simple file name with no extensions
  href = href;
  try {
    await loadScript(href+".js");
    console.log("Script " + href + "loaded and executed.");
    finishfetchPageToAuxOverlay(href, params, anchor);  // where the page is rendered
  } catch (error) {
    console.error(error);
  }
}



function finishfetchPageToAuxOverlay(href, params, anchor)
{
  onAuxPage = true;
  fetchUrlParameters( params );
  auxOverlay.innerHTML = pageContentString;
}



function loadScript(src) {
      // Dynamically loads a script and returns a promise.
      // src is the URL of the script to load.
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true; // Prevents blocking the browser during download

    // The 'load' event fires after the script has downloaded AND executed
    script.onload = () => resolve(src);
    
    // Handle loading errors
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`));

    document.head.appendChild(script);
  });
}




function clarifyNumber(n)
{
  var i = Number(n);
  if ( (typeof n) == "number"){return n};  // n is a number
  if ( ("" + i) == n){return i}  // n is a string representing a number. return the number
  return n;  // n is neither a number nor a string representing a number
}


function isNumber(value) { return ((typeof value) === 'number') }

function numberOrUndefined(value){ return isNumber( value) ? value : undefined }









// ============================================  URL FUNCTIONS  ======

function findURLParts()
{
                            // The purpose of this function is to find values related to how this page was reached.
                            // Some of these are taken from the url, including file name, ?params and ancohors.
                            // If reached by history.go(x), some are from the history state.
                            // Other parameters may be set by localStorage or sessionStorage.
                            // Particular values to find include:
                               // howReached - The page was reached from history, internalLink from a guide page, or externalLink
                               // URLBase - path to the root file (where guide.js resides)
                               // currentHref - html file name without path or extensions
                               // language (as determined by file path through /en/ or /fr/
                               // pageType
                               // stOfRecord - last subtopic reached as part of the outline
                               // currentSubtopic - subtopic, but may be for an AUX page (used as drill down)
                               // showEditorsVersion.  Passed as "?T=1" - text-only flag
                               // wKey. Passed as "?w=reference" - word for glossary or key for popup
                               // stFromUrlParams.  Passed as "?C=nn" - currentSubtopic for emptypage, if needed.
                               // onAuxPage
                               // onAuxPageNoX
                               // onTransitionPage
                               // onForwardTransition
                               // onBackwardTransition
                               // onEmptyPage
                               // onHomePage
                               // *** lookparams are retrieved from localStorage
  var i;
  var lastFolder;
  var str = document.URL;
  var temp;
  var timeStamp;
  var state = window.history.state;
  var csSource = "unknown"; //  source for value of currentSubtopic.  used for debugging


notification("Entering findURLParts with url=" + str + " END-URL");

if( state ){dumpObject("history.state on entry: ", history.state)} else{ notification("history.state is empty")};

log("Session storage on entry:   sessionStorage=" +sessionStorage 
       + " timestamp="  + sessionStorage.getItem( "timestamp" )
       + " stOfRecord=" + sessionStorage.getItem( "stOfRecord")
       + " auxStack="   + sessionStorage.getItem("auxStack") 
       + " pageType="   + sessionStorage.getItem("pageType")  );


  howReached = (state && state.visited) ? "history" : wasInternalLink() ? "internalLink" : "externalLink";
  URLBase = "";

  //____ Get currentHref, the html file name without path or extensions. ____
  currentHref = getFileNameFromUrl( str );
 
  // ____ Get any saved look/settings parameters, or leave defaults if none saved. ___
  fetchLookParameters() // if none are in localStorage, then defaults remain in place

  // ____ Initialize musicMachine position from sessionStorage, if available, or defaults _____
    musicStatus =     sessionStorage.getItem( "musicStatus"     ) || musicStatus;
    musicTrackIndex = sessionStorage.getItem( "musicTrackIndex" ) || musicTrackIndex;
    musicPosition =   sessionStorage.getItem( "musicPosition"   ) || musicPosition; 
    if (musicStatus=='onAndActive'){musicStatus='onButNewPage'};

  // ____ Insure we have a valid homePageNumber
  if ( typeof homePageNumber  == "string" ){homePageNumber = Number(homePageNumber)}
  if ( homePageNumber == undefined || homePageNumber == null){homePageNumber = 1}

  fetchUrlParameters();

  pageType = howReached=="history" ? state.pageType  : getPageTypeFromURL();
  notification("PAGE TYPE = " + pageType);

  // ____Calculation of page-types shortcut Booleans____
  onAuxPage   = pageType == "auxTopic" || pageType == "auxNotTopic";
  onAuxPageNoX = onAuxPage && noX;
  onTransitionPage = pageType == "transition";
  onForwardTransition =  onTransitionPage && (wKey == "guide_transForward" || wKey == "guide_endAll" );
  onBackwardTransition = onTransitionPage && (wKey == "guide_transBack"    || wKey == "guide_atTop"  );
  onEmptyPage = pageType == "emptyPage";
  onHomePage  = pageType == "home";
  if ( onHomePage ) {homePageNumber = Number(currentHref.charAt(4)); notification("Home page number=" + homePageNumber )};

  onSearchResult = subtopicNumberFromHref( "search" ) == stOfRecord; // ????? may need some other test

  // ____Calculate language and URLBase from url __________
  str = document.URL;
  str = str.slice(0, str.lastIndexOf("/"));
  lastFolder =  str.slice(str.lastIndexOf("/")+1, str.length);
  if (lastFolder == "en" || lastFolder == "fr") 
  { 
     language = lastFolder;
     URLBase = "../"; 
  }; 


  switch (howReached)
  {
    case "history":
      stOfRecord = state.stOfRecord;
      auxStack = state.auxStack || "";
      break;
    case "internalLink":
       stOfRecord = sessionStorage.getItem( "stOfRecord" );
       auxStack =   sessionStorage.getItem( "auxStack" );
       break;
    case "externalLink":
       stOfRecord = subtopicNumberFromHref( currentHref );  // positive integer if on a topic page, else 0
       auxStack = "";
       break;
    default: error("Error in findURLParts");

  }


  if ( subtopicNumberFromHref( currentHref ) ){csSource="fileName"; currentSubtopic = subtopicNumberFromHref( currentHref )}
  else { if (stFromUrlParams){csSource="?Param"; currentSubtopic = stFromUrlParams}
         else { if (stOfRecord){csSource="stOfRecord"; currentSubtopic = stOfRecord}
                else {csSource="zeroDefalut"; currentSubtopic = 0 } } }


dumpObject("Params before save",
           {currentSubtopic: currentSubtopic,  csSource: csSource, stOfRecord: stOfRecord, auxStack: auxStack} )
dumpObject("Their types:",
           {currentSubtopic: typeof currentSubtopic,  csSource: typeof csSource, stOfRecord: typeof stOfRecord, auxStack: typeof auxStack} )



  // Last Chance set of bad parameters
  if ( (typeof currentSubtopic) == "string" ){ currentSubtopic = parseInt(currentSubtopic)};
  if ( (typeof stOfRecord)      == "string" ){ stOfRecord      = parseInt(stOfRecord)};

  if ( (typeof currentSubtopic) != "number"){currentSubtopic = subtopicNumberFromHref( currentHref )};
  if ( (typeof stOfRecord) != "number"  || Number.isNaN( stOfRecord)   ){log("stOfRecord NaN"); stOfRecord=0};
  if ( (typeof auxStack) != "string"        ){auxStack=""};


dumpObject("Params before save, with cleanup",
           {currentSubtopic: currentSubtopic,  csSource: csSource, stOfRecord: stOfRecord, auxStack: auxStack} )
dumpObject("Their types:",
           {currentSubtopic: typeof currentSubtopic,  csSource: typeof csSource, stOfRecord: typeof stOfRecord, auxStack: typeof auxStack} )


  // Set nextPageObject with parts for this CURRENT page.  If there is a refresh, history.state will have our data.
  nextPageObject= { stOfRecord: stOfRecord, auxStack: auxStack, url: document.URL, pageType: pageType  };

dumpObject( "nextPageObject on initilize: ", nextPageObject);

  saveHistoryState();  // This also gets called in onPageClose

dumpObject( "HSTATE on exit: ", history.state);

log("In findURLparts,    href="      + currentHref
               + " stOfRecord="      + stOfRecord 
               + " currentSubtopic=" + currentSubtopic
               + " howReached="      + howReached
               + " auxStack="        + auxStack );
notification("end of findUrlParts");
};







function dumpObject(text, object)
{
  text=text||"";
  for (var p in object){text = text + " " + p + "=" + object[p]}
  log(text); // KEEP !!!
}



function jStringify( item ){ return JSON.stringify(item) }


function jParse( jsonString ){ return  (typeof jsonString == "string") ? JSON.parse(jsonString) : jsonString }



function getFileNameFromUrl( str )  // Get html file name without path or extensions.
{
  var i = str.lastIndexOf(".html");
  str = (i == -1) ? str.slice(str.lastIndexOf("/")+1, str.length)
                  : str.slice(str.lastIndexOf("/")+1, i)
  return str
}


function wasInternalLink()  // Detects whether page reached by following a link from another guide page.
{                           // Assume true if user clicked a link in our systrem in last 5 seconds.
  var answer;
  var timeStamp = sessionStorage.getItem("timeStamp");
  if ( timeStamp )
  { 
    timeStamp = parseInt( timeStamp );
    answer = ( Date.now()-timeStamp ) < 5000;
  }
  else { answer = false }
  return answer;
}


function getPageTypeFromURL()  // Returns on of  ["home", "topic", "auxTopic", auxNotTopic", "transition", "emptyPage"]
{
  if (currentHref.charAt(0)=="_"){ return "auxNotTopic" };
  if (currentHref=="emptypage"  ){ return "emptypage" };
  if (currentHref.substring(0, 4) == "home" ){ return "home" };
  if ((currentHref=="showMore")  
                     && (    wKey== "guide_atTop"
                          || wKey== "guide_endAll"
                          || wKey== "guide_transBack"
                          || wKey== "guide_transForward"
                        )){ return "transition" };
  if (subtopicNumberFromHref( currentHref ))
  {
     if ("auxTopic" == sessionStorage.getItem("pageType")){ return "auxTopic" }
     else {return "topic"};
  }
  return "auxNotTopic";
}




function fetchUrlParameters( overRidingParamList )  // If overRidingParamList is not present, use ?pram section of url
{
  //  Fetch in URL parameters from the query string, if any.
  //     T is a boolean which is true if writing a page in "text-only" mode for use by human editors
  //     w is the glossary word or a reference key to be used in a popUp.
  //     C is the currentSubtopic for some pages from which the currentSubtopic cannot be found from the url, such as empty.html

  // _T_
  showEditorsVersion = (parameterFromURL("T", overRidingParamList) != ""); // any non-blank value is considered TRUE

  // _w_
  wKey = parameterFromURL( "w", overRidingParamList );  // w is the word key for gloss and ref popups.

  // _C_
  stFromUrlParams = parameterFromURL( "C", overRidingParamList ); 
}



                         // help find it:  subtopicfrom  fromURL
function subtopicNumberFromHref( href )       //  Returns index of href's suptopic on the allSubtopics list.
{                                               //  Returns 0 (a resered position and Boolean false) if item not found. 
                                                //  Note that  0 tests as false. Eg. (0 ? "A" : "B") returns "B"
 for (let i = 1; i < allSubtopics.length; i++)
  { 
     if ( hrefMatch(href, allSubtopics[i].href) ){return i };
  };
  return 0;  // 0 tests as false
};


function hrefMatch(h1, h2)
{
  var answer;
  h1 = h1.split(".")[0].toLowerCase();  // strip off any file type and anchor. 
  h2 = h2.split(".")[0].toLowerCase(); 

  answer = (    ( h1 == h2 )
             || (  h1.charAt(0)=="*" &&  h1.substring(1) == h2 ) 
             || (  h2.charAt(0)=="*" &&  h2.substring(1) == h1 ) 
           );
  return answer;
};





function parameterFromURL( param, overRidingParams )  //  returns parameter value as a STRING, if found, else the empty string
{
  var s;
  var str = overRidingParams || document.URL;  // take params from overRidingParams if available, else from url
  var j;
  var i = str.lastIndexOf( param + "=" );
  if ( i== -1)  { return ""; };  // param not found

  j = param.length + 1;                // the +1 is for the space taken by "="
  str = str.slice(i+j, str.length); 

  var i = str.search( "&" );  // "&" separates variables.  foo.com/file/page.html?x=1&y=2#anchor
  if ( i > -1)  { return str.slice(0, i) } ;

  i = str.search( "#" );  // Cut off any anchor on last variable
  if ( i > -1)  { return str.slice(0, i) };

  return str;
};


function scrollToAnchor()  // used to scroll to the anchor provided in the page's  URL
{                          // Should be called AFTER the page has had time to fully expand
  var str = document.URL;
  var i = str.lastIndexOf( "#" );
  if ( i== -1)  { return  }; // no anchor
  str = str.slice(i+1, str.length); // anchor name
  var element = document.getElementById(str);  // anchor element
  if (element) { element.scrollIntoView({ behavior:'smooth' })  };
}




// ============================  ENCODING OF LAYOUT PARAMETERS  =====




function lookParamsToLocalStorage()  // Used at onPageClose to record all the look params
{
    var newLookObject = {};
    var lookParametersAsString;

    for (let i=0; i<lookParameters.length; i++ )
    { newLookObject[lookParameters[i].name] = eval(lookParameters[i].name);  }

    lookParametersAsString = jStringify(newLookObject);
    localStorage.setItem("storedLookParameters", lookParametersAsString);
}


function setLookParam( paramName, value) // Used whenever any lookParam is changed

{
  eval( paramName + "= value" );
  lookParamsToLocalStorage();
}

function addParamToUrl(url, parameter, value)
{
  var i = url.indexOf("#");
  var urlPreHash;
  var hash;
  if (i<0){urlPreHash=url; hash=""}
  else
  {
     urlPreHash = url.substring(0, i);
     hash = url.substring(i);
  }
  if( url.indexOf("?") >= 0 ){return urlPreHash + "&" + parameter + "=" + value + hash}
  else {return urlPreHash + "?" + parameter + "=" + value + hash}
}




// ============================  DECODING OF LAYOUT PARAMETERS  =====

function  fetchLookParameters()  // returns true if parameters found in localStorage
{
  var p;
  var t;
  var v;
  var fetchedLookObject = localStorage.getItem("storedLookParameters");
  fetchedLookObject = jParse(fetchedLookObject);

  
  if ( fetchedLookObject )
  {  for (let i=lookParameters.length-1; i>=0; i-- )
     { 
       p = lookParameters[i].name;
       t = lookParameters[i].type;
       v = fetchedLookObject[p];
       eval(`${p}=v`);
     }
     return true;
  }
  return false;
}



function showLookParams()
{
  var str = "";
  for (let i=lookParameters.length-1; i>=0; i-- )
  { str = str + lookParameters[i].name + "=" + eval( lookParameters[i].name ) + "   " ;};
}



function addParam( parameterList, newParam, newValue )
{
  if ( parameterList == "" ) { return `?${newParam}=${newValue}`   }
  return `${parameterList},${newParam}=${newValue}`;
}


//  ^^^^^^^^^^^^^^^^^^^^^^  END OF PARAMETER ENCODING / DECODING ^^^^^^^^^^^^^^^^^^^^^^^^^









//  ======================================  NAVIGATION-BAR ICON CLICK EVENT HANDLERS  =====

function showTopics( event )
{
  if ( event ) { event.stopPropagation() };
  hideDropdownLists();
  document.getElementById("topicList").style.display  = "block"; 
  okToHideDropdowns =true;
};


function showSettings( event ){ useSettingsDiv( event, getSettingsMenuInnerHTML() )}



function subtopicPrev( event )  
   // NOTE: On a real topic page, this takes user to *previous topic* in outline.
   // On any AUX page (including topics used as AUXes), this implements a backup to *previous page*.
{
  event.stopPropagation();
  if ( !onAuxPageNoX  || onTransitionPage)
  { // Case for switching between true topics.
    subtopicPrev2( event ); return
  }
  else { specialBack() };
}

function specialBack()
{
    // Code for going back to to a previous page (backing up) from an AUX page.
    // But if there has been a long delay (so that the user has lost context),
    // back up to the home page.
    // Also, if the backup topic coded for the AUX page in its URL search parameters does not match
    // the last real topic used in this session as recorded in sessionStorage, this indicates that 
    // the user entered an AUX-page name in the url entry area by hand and it is out of sync with
    // the last real topic used in this session.  Again, back up to home page.
    
    if ( stOfRecord || auxStack.length>0) { history.back() } else { goHome() };
}


function subtopicPrev2( event )
{
  event.stopPropagation();
  if (currentSubtopic == 1) // on first subtopic trying to move back
   {
     if (showTransitionPages &&  ! onTransitionPage ) 
     { jumpToPopup( "guide_atTop" )}
     else 
     { switchSubtopic( allSubtopics[allSubtopics.length-1] ) };
   }
   else
   {
      if (onTransitionPage)
      { 
          switchSubtopic( allSubtopics[currentSubtopic - (onBackwardTransition ? 1 : 0)] ) 
      }
      else
      {
        if ( showTransitionPages && haveTopicChange( -1 )  )
        { jumpToPopup( "guide_transBack" )  }
        else
        { switchSubtopic( allSubtopics[currentSubtopic-1] )}
      }
   }
};




var showTransitionPages=true;

function subtopicNext( event )
{
  event.stopPropagation();
  
  if ( onAuxPageNoX  && ! onTransitionPage) 
  { 
     if ( onSearchResult ){  window.close() }
     specialBack(); 
     return;
  };

  if (currentSubtopic == (allSubtopics.length-1) ) // on last subtopic trying to move forward
   {
     if (showTransitionPages &&  ! onTransitionPage ) { jumpToPopup( "guide_endAll" )}
     else { switchSubtopic( allSubtopics[1] ) };
   }
   else
   {
      if (onTransitionPage)
      { 
          switchSubtopic( allSubtopics[currentSubtopic  + (onForwardTransition ? 1 : 0)] ) 
      }
      else
      {
        if ( showTransitionPages && haveTopicChange( 1 )  )
        { jumpToPopup( "guide_transForward" )  }
        else
        { switchSubtopic( allSubtopics[currentSubtopic+1] )}
      }
   }
};






function haveTopicChange( direction )  // directiion is +1 for moving forward or -1 for backward
{
 return ( allSubtopics[stOfRecord].topic != allSubtopics[stOfRecord + direction].topic );
}


function hideDropdownListsEvent( event )
{
  event.stopPropagation();
  if (okToHideDropdowns ){   hideDropdownLists()  };
};



function hideDropdownLists()
{
  var settingsOpen=false;
  var collection = document.getElementsByClassName('dd'); // dd is for drop downs
  for (let i=0; i<collection.length; i++ ) 
  { 
    if( collection[i].style.display != "none" &&  collection[i].id=='settings' ){ settingsOpen=true }; 
    collection[i].style.display = "none"; 
    if( collection[i].id=="temp"){collection[i].remove() }
  };
  if ( settingsOpen ){ log("FOUND OPEN SETTINGS DROPDOWN"); postedChanges=[] };
};



function goHome( event )  // event parameter is optional
{
  var url;
  if ( event !== undefined ){ event.stopPropagation() };
  if ( homePageNumber == 2 ){homePageNumber = 1 };    // **home change**  The splash+home (home2) converts to home1
  url = "home" + homePageNumber;
  jumpTo( url, false, "", "" );
};



function swapHomePage()
{
  var newURL;
  homePageNumber++;
  if ( homePageNumber >= 2 ){ homePageNumber = 0 };
  newURL =  URLBase + language + "/home" + homePageNumber + ".html" ;
  jumpTo( newURL );
}







//                                                               =================================
//                                                               *****       BANNER BAR      *****
//                                                               =================================


function navBar()  // returns a <div> element, not html text
{
  var audio;      // WARNING.  This audio is just about the music.  Best to hide it.
  var bannerTop;
  var outline;
  var settings;
  var navbarHTML;  // <--note: this is the navbar's INTERNAL html
  var localPageType = onHomePage ? "homePage" : onTransitionPage? "trans" : onAuxPageNoX ? "auxNoX" : onAuxPage ? "aux_X" : "other";
  var iconHeight = 1.6*navBarFontSize;

  iconHeight = (viewportWidth>=600) ? iconHeight : iconHeight * (viewportWidth/600);
     

  switch (localPageType )
  {

  case "homePage":      // ************************************ BANNER FOR HOME PAGE **************************** 

     // ___ Provide spot for display of full  outline menu (AKA topiclist)
     outline  = `<div id='topicList' class='topicListPlacementNormal dd tight'>${getTopicList()}</div>`;

     navbarHTML =
        `  
           <!-- ___ Chartres Guide Image ___ -->
           <div class="navicons" style="float: left; height:${iconHeight}px" id="ChartresGuide">
                <img src='${URLBase}${VERSION}/icons/menu.png'      onclick='jumpTo("menu")'>
                <img src='${URLBase}${VERSION}/icons/bannerLabel_${language.toLowerCase()}.png' id="CGImage">
           </div>

           ${getSettingsMenuDiv()}

           <!-- ___ icon controls ___ -->
           <div class="tight navicons" style="height:${iconHeight}px; float: right; background-color: transparent;" id="navicons">
                <img src='${URLBase}${VERSION}/icons/settings.png'  onclick='jumpTo("settings", true)'>
                <img src='${URLBase}${VERSION}/icons/menu.png'      onclick='jumpTo("menu")'>
           </div>

           <!-- ____ AFC Text ____ -->
           <div style="margin 0 auto;">
              <p style="text-align: center; margin-bottom:0.3em"> <br>
                <span style="font-size: 0px">_</span>&nbsp;by&nbsp;<a href="https://www.friendsofchartres.org/"
                         ><span style="font-color: yellow" 
                         >American&nbsp;Friends&nbsp;of&nbsp;Chartres&nbsp;</span></a>
              </p>
           <div>

           ${ (currentHref == "home1"  || currentHref == "home2") ? outline + getBreadcrumbPath()  : "" }`;  //   **home change**
  break;



  case "aux_X":      // ************************************ BANNER for AUX PAGES when  USINF X to back out **************************** 
     navbarHTML =
        `<div>
           <div class="navicons" style="float: left" id="ChartresGuide">
                <img src='${URLBase}${VERSION}/icons/bannerLabel_${language.toLowerCase()}.png' id="CGImage" onclick="goHome()">
           </div>
           ${getSettingsMenuDiv()}${audioElement()}
           <div class='navicons tight' id="navicons">
                <img src='${URLBase}${VERSION}/icons/audioOff.png' onclick='handleAudioButton( event )' id='speaker'>
                <img src='${URLBase}${VERSION}/icons/settings.png' onclick='showSettings( event )'>&nbsp;
                <img src='${URLBase}${VERSION}/icons/x.png' onclick="window.history.go(-1)" >
           </div>
        </div>`
  break;



  case "auxNoX":  // fall through
  case "trans":   // fall through
  case "other":     // ******************************* BANNER & NAV BUTTONS FOR MOST PAGES **************************** 
     bannerTop =
           `<div style='width: 100%'>
                 <!-- ____ Logo Image ____ -->
                 <div class="navicons tight" style="float:left; display: inline; height:${iconHeight}px;" id="ChartresGuide">
                      <img src='${URLBase}${VERSION}/icons/menu.png'      onclick='jumpTo("menu")'>
                      <img src='${URLBase}${VERSION}/icons/bannerLabel_${language.toLowerCase()}.png' id="CGImage" onclick="goHome()">
                 </div>

                 <!-- _____ icon controls ___ -->
                 <div class='navicons tight' id="navicons" style="height:${iconHeight}px;">
                     &nbsp;&nbsp;
                     ${iconsForOrdinaryToolBar()}
                 </div>
            </div>`;

            // ____  OUTLINE / SETTINGS  /AUDIO  _____

     outline  = `<div id='topicList' class='topicListPlacementNormal dd tight'>${getTopicList( false )}</div>`;
     settings = getSettingsMenuDiv();
     audio    = audioElement();  // This may just establish the audio interface, but
                                 // returns a control bar that can be included on our navbar.

    navbarHTML =    bannerTop 
           +      "<div class='tight'>"
           +         ( isCanterbury ? "" : outline )  // if not isCanterbury, include old-school drop-down menu
           +         settings
           +         "<div width='100%' class='tight'>"
                          + audio 
                          + "<div class='tight' style='display: inline-block; padding-left: 1em; clear:both; width:100%'>" 
                          +      getBreadcrumbPath( )
                          +  "</div **TD></div **A&TD>"
           +      "</div>"
  break;
  default: error("ERROR: page-type error in function navbar");   
  }


  nbElement = document.createElement("div");
  nbElement.id = "topnav";
  nbElement.className = "topnav";
  nbElement.onmouseup = "hideDropdownListsEvent";
  nbElement.innerHTML = navbarHTML;

  return nbElement;
};

function auxStackAsLinks()
{
  var str="";
  var stackArray = auxStack.split(auxStackSeparator);
  if( stackArray.length==1 && stackArray[0]==""){return ""};
  str = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp";
 // for (var x of stackArray){str=str + pagePathSeparator + x};
  for (var i=0; i<stackArray.length; i++)
  {
    if ( i < (stackArray.length - 1))
    {str=str + pagePathSeparator + `<a href="javascript:history.go(${0-(stackArray.length-i-1)})">${stackArray[i]}</a>`  }
    else
    {str=str + pagePathSeparator + stackArray[i]  }

   
  }
  return str;
}




//                                                               =================================
//                                                               *****       FOOTER BAR      *****
//                                                               =================================
function footer()
{
  notification(" Call to footer  " + tStampStr());
  footerElement = document.createElement("div");
  footerElement.id = "footer";
  footerElement.className = "footer";
  footerElement.style.width = (window.innerWidth - 20) + "px";  // scrollbar-safe width
  footerElement.onmouseup = "hideDropdownListsEvent";
  footerElement.innerHTML = footerHTML();

  document.body.append( footerElement );

}






function iconButton( show, icon, op, auxilary )
{
  return show ? `<img  height="${navBarFontSize}px" src="${URLBase}${VERSION}/icons/${icon}.png" onclick="${op}" ${auxilary}>`
              : "";
}

function iconsForOrdinaryToolBar()
{
  var str="";
  var include=true;
  for (i=0; i<tbIcons.length; i++)
  {
    var param="tbShow" + tbIcons[i].name;
    var icon = tbIcons[i].icon;
    if (param == "tbShowAudio") { icon = generalAudioOn() ? 'audioOn' : 'audioOff'};  
    if ( onAuxPage )
    { 
      if (icon=="left"  ){ include=false };
      if (icon=="right" ){ icon="up" };  // substitution of down arrow for left arrow or prev arrow on AUX page
    }

    if (include ) {str = str + iconButton( eval(param), icon, tbIcons[i].op, tbIcons[i].auxilary )};
    include=true;
  }
  return str;
}




function audioElement()
{                            // This function does two things:
                             // 1) It sets up an <audio> element that is used for playing music.
                             // 2) it produces controls that may be placed in the navbar.
                             // NOTE: this is not for ALL the audio.  commentaryMachine is not included

  var audio = autoElementDisplayOn ? "controls" : "";  //  "controls" causes the audio controls to display
  audio = `<div style='float: right'>
               <audio ${audio}  id='musicMachine' 
                      style='height: ${0.7*navBarFontSize}px; 
                             width: ${viewportWidth/3}px; min-width: ${200}px; max-width: ${400}px; 
                             padding-right: 0.5em'>  
                  <source src='../${VERSION}/music/AveMaria.m4a' type='audio/mp4'>
                  No audio support.
               </audio>
          </div>`; 
  return audio;
}

function useSettingsDiv( event, innerHTML )
{
  event && event.stopPropagation();
  hideDropdownLists();
  postedChanges=[];
  document.getElementById("settings").innerHTML =  innerHTML;
  document.getElementById("settings").style.display  = "block";  // show as a block
  okToHideDropdowns =true;
}




async function showShare( event )
{
  event.stopPropagation();
  hideDropdownLists();
  var data = {url: document.URL, text: (onHomePage ? "Chartres Cathedral" : document.title)};
  var timeoutForShare=setTimeout(`shareAlt("${document.URL}")`, 1000);
  try         { await navigator.share( data ); clearTimeout(timeoutForShare) }
  catch (err) { error("Share failed.  Error: " + err )}
}

function shareAlt( url )
{
  var str = `<div style='position:absolute; top: -5px; right: 0px'>${xCancel}</div><br>
             Your share request could not be processed.<br>
             But here is the url to copy and share:<br><br>` 
             + url + "<br><br><hr>" +  buttonToCancel();
  useSettingsDiv( false, str);
}


function vDotsMenu( event ){ useSettingsDiv( event, getvDotsMenuInnerHTML() )}

function getvDotsMenuInnerHTML()
{
  var str= `<div style='position:absolute; top: -5px; right: 0px'>${xCancel}</div><br>
            Tools<br><table class='naviconsVDot'>`;
  for (i=0; i<tbIcons.length-1; i++)  // -1 prevents vDots display on the menu.
  {
    var param="tbShow" + tbIcons[i].name;
    var icon = tbIcons[i].icon;
    var op   = tbIcons[i].op;
    if (param == "tbShowAudio") { icon = generalAudioOn() ? 'audioOn' : 'audioOff'}; 
    str = str + `<tr><td>${iconButton(true, icon, op, "" )}</td><td><a href="#!" onclick='${op}'>${lingua(tbIcons[i].name)}</a></td></tr>`;
  }
  return str + "</table><hr>" +  buttonToCancel();
}



function tbToolUseChange(event)
{
  var element = event.target;
  var c= element.className;
  if (c=="tbIconOn"){ element.classList.replace( "tbIconOn",  "tbIconOff" )}
               else { element.classList.replace( "tbIconOff", "tbIconOn"  )}
  postChange( event, element.id, (c!="tbIconOn") );  // c has the old value
}




//                                                               =================================
//                                                               *****     SETTINGS MENU     *****
//                                                               =================================

function getSettingsMenuDiv()  // produces menu <div> with no content.
{
return  `<div id='settings' 
                   class='settings dd' 
                   style='right: 10px; top: 10px; font-size: ${navBarFontSize}px; width: ${0.9 * viewportWidth}; padding:10px;'
                   onmouseup='mouseUpInSettings'>
         </div>`;
}


function getSettingsMenuInnerHTML()
{
  var settings;
  settings =  `<div style='position:absolute; top: -5px; right: 0px'>${xCancel}</div><br>
               <span style="font-size:200%">Settings Menu</span><br><br>`
            + buttonsToAcceptOrCancel()
            + '<br style="clear: both"><hr>'
            + ( multilingual ?  control4language() : "" )

            + control4colors()
            + control4fontSize()
            + TFSelector( "Automatically select font size to fit display area,<br>(Ignore font size selected above.)", "autoSizeToggle()", autoFont)

            + TFSelector( lingua("displayFpSel"), "mapToggle()", mapMode )
            + TFSelector( "Make photos more dynamic by adding slow movement?", "KBToggle()", KenBurnsOn)
            + control4overlaySpeed()

            + TFSelector( lingua("scrollNavSel"), "navScrollToggle()", LetNavbarScroll)
              // + TFSelector( lingua("displayTitle"), "titleToggle()", pageTitleOnNavbar )
              // + control4Tools()
              // + TFSelector( "Allow lines of text to fill width of screen?<br>(If NO, limit to comfortable reading width by adding margins.)",
              //                        "widthToggle()", useFullWidth)
              //+ TFSelector( "Display audio controls on banner bar? ",   "audioDisplayToggle()", autoElementDisplayOn )
           ;

  return settings;
}

function buttonsToAcceptOrCancel()
{
  return  buttonToCancel()
          + `<button class='applyNewSettings' onclick='javascript: acceptSettings()' 
                  style='float: right; color: #999999' disabled; >${lingua("apply")}</button>`;
}

function buttonToCancel()
{
 return `<button onclick='javascript: hideDropdownLists()' style='float: right'>${lingua("cancel")}</button>`;
}


function settingsUnit( prompt, select )
{
  if (isCanterbury){ return select }  // The canterbbury style just returns the control.  The automatic text is tossed.
  return `<table width=100%><tr><td width=100%>${prompt}</td><td>${select}</td></tr><table><hr>`
}


function TFSelector ( text, js, boolean )  // True-False selector
{
  var YES =  boolean ? "selected" : "";
  var NO  = !boolean ? "selected" : "";
  var select= `<select onChange='javascript:${js}'>
                 <option ${YES} value=true>${lingua("yes")}</option>
                 <option ${NO} value=false>${lingua("no")}</option>
              </select>`
  return settingsUnit( text, select );
}




function control4language()
{
  select =  `<select onChange='javascript:switchLanguage()'>  ${languageOptions()}  </select>`;
  return settingsUnit( lingua("language"), select );
}


function languageOptions()
{
  var L;
  options = "";
  for (i=0; i<languagesAvailable.length; i++)
  {
    L=languagesAvailable[i];
    selected = (language == L[0]) ? "selected" : "";
    options = options + `<option value="${L[0]}" ${selected}>${L[1]}</option>`;
  }
  return options;
}




function control4overlaySpeed()
{
  var namesList = ["OFF", "fastest", "fast", "medium fast", "medium", "medium slow", "slow", "slowest"]
  return controlGenerator( namesList, overlayTransSpeed, 
                           "Select speed for advancing overlays on photos:", "changeOverlaySpeed()" )
}



function control4colors() 
{ 
  var namesList = eval( "STYL." + ("name_"+language) );
  return controlGenerator( namesList, STYLselected, lingua("themeSel"), "changeThemeIndex()" )
};



function control4home() 
{ 
  var namesList = ["Splash Landing, then Outline. Pick page from outline.", 
                   "Splash Landing, then Card Stacks. Pick page from stack.",
                   "Field shown above Card Stacks. Pick page from stack.", 
                   "Field shown above Section Photos. Pick section then page."] ;
  return controlGenerator( namesList, homePageNumber, "Home Page", "changeHomePage()" )
};


function controlGenerator( optionsList, indexOfSelected, queryText, jsCode )
{
  var options = "";
  var selected;
  for (let i=0; i<optionsList.length; i++)
  {
     selected = i==indexOfSelected ? "selected" : "";
     options = options + `<option value=${i} ${selected}>${optionsList[i]}</option>`
  }
  var select =  `<select onchange="javascript:${jsCode}">${options}</select>`;

  return settingsUnit( queryText, select ); 
}



function control4fontSize()
{
  var h;
  var c;
  var options = "";
  var heightHack;
  var displayHeight = Math.max( navBarFontSize, fontScale[fontScaleIndex]*nativeFont_EM_inPX );
  heightHack = `<span style="font-size: ${displayHeight}px">&nbsp;</span>`
  for (let i=0; i<fontScale.length; i++)
  {
     h = fontScale[i]*nativeFont_EM_inPX;
     c = (i==fontScaleIndex) ? "fsSelected" : "fsNotSelected";
     options = options + `<button class="${c}" style="font-size: ${h}px;" value=${i}>a</button>`
  } 

  var select = `<div id="fsDiv"  style="display: inline" onClick="changeFontScaleIndex()">${options}</div>`;
  if (isCanterbury ){return select};
  return lingua("fontSizeSel") 
         + `<table style="width: 100%"><td style="text-align: right">${select}</td></tr></table> <hr>`;
}



function control4Tools()
{
  var str= `<div>${lingua("vDotMenu")}</div><div class='naviconsVDot'>` ;
  for (i=0; i<tbIcons.length-1; i++)  // -1 prevents vDots display on the menu.
  {
    var param="tbShow" + tbIcons[i].name;
    var icon = tbIcons[i].icon;
    if (param == "tbShowAudio") { icon = generalAudioOn() ? 'audioOff' : 'audioOn'};  // if on, icon is to turn it off
    str = str + toolControl(tbIcons[i]);
  }
  return str + "<hr></dir>";
}

function toolControl( tbIcon )
{
  var param = "tbShow" + tbIcon.name;
  var c = eval(param) ? "tbIconOn" : "tbIconOff";
  return  `<img  id='${param}' class='${c}' height='${navBarFontSize}px' 
                 src='${URLBase}${VERSION}/icons/${tbIcon.icon}.png' onclick='tbToolUseChange(event)'
                 style="margin: 2px">`
}





function control4useCardStacks()
{
  var namesList = ["Section-page view", "Stacked-topics view"]
  return controlGenerator( namesList, useCardStacks, 
                           "Select home-page navigations:", "cardStackToggle()" )
}




//_____________________________________________________________________________________________________________
//
//                                                 event handlers for controls in the settings menu 
//_____________________________________________________________________________________________________________


function postChange( event, param, val ) 
{ 
  event.stopPropagation();

  switch (typeof eval( param ))
  {
     case "integer" : if(typeof val != "integer"){ val=Number(val)  }; break;
     case "boolean" : if(typeof val != "boolean"){ val=(val=="true")}; break;
     default:
  }

  postedChanges[postedChanges.length] = [param, val] ;


  document.querySelectorAll('.applyNewSettings').forEach(applyButton => 
  {
    if ( applyButton )
    {
      applyButton.disabled = false;
      applyButton.style.backgroundColor="red";
      applyButton.style.color="white";
    }
  });
};


function acceptSettings()
{
  var val;
  var param;
  var exp;
  for(let i=0; i<postedChanges.length; i++)
  {
      param =  postedChanges[i][0];
      val = postedChanges[i][1];  
      exp =   param + "=val";
      eval( param + "=val" );
  }
  if (isCanterbury) {log("BACKUP"); history.back()};
  hideDropdownLists();  // Needed in case user backs up onto the page
  if ( onHomePage ) { goHome() }    //  forces a reload of the page
  else              { jumpTo( currentHref ) }
}


function changeHomePageNumber(){ postChange( event, "homePageNumber",    parseInt( event.currentTarget.value )) };

function changeThemeIndex(){     postChange( event, "STYLselected",      parseInt( event.currentTarget.value )) };

function changeHomePage(){       postChange( event, "homePageNumber",      parseInt( event.currentTarget.value ))};



function changeOverlaySpeed(){   postChange( event, "overlayTransSpeed", parseInt( event.currentTarget.value )) };



function switchLanguage(){       postChange( event, "language",          event.currentTarget.value ) };

function oldChangeFontScaleIndex(){ postChange( event, "fontScaleIndex",    event.target.value ) };

function autoSizeToggle(){       postChange( event, "autoFont",           event.currentTarget.value ) };

function cardStackToggle(){      postChange( event, "useCardStacks",       event.currentTarget.value ) };

function mapToggle(){            postChange( event, "mapMode",           event.currentTarget.value ) };

function widthToggle(){          postChange( event, "useFullWidth",      event.currentTarget.value ) };

function titleToggle(){          postChange( event, "pageTitleOnNavbar", event.currentTarget.value ) };

function KBToggle(){             postChange( event, "KenBurnsOn",        event.currentTarget.value ) };

function sidbarGlassToggle(){    postChange( event, "sidebarGlass",       event.currentTarget.value ) };

cardStackToggle

function audioDisplayToggle(){   postChange( event, "autoElementDisplayOn", event.currentTarget.value ) };

function navScrollToggle(){      postChange( event, "LetNavbarScroll",    event.currentTarget.value ) };


function changeFontScaleIndex()
{ 
  var v =  event.target.value;
  var fsDiv = document.getElementById("fsDiv");
  var button;
  var buttons = fsDiv.children;
  var oldValue = fsDiv.oldValue==null ?  fontScaleIndex : fsDiv.oldValue;
  if (oldValue == v) { return };
  for (let i=0; i<buttons.length; i++)
  {
    button = buttons[i];
    button.className = button.value==v ? "fsSelected" : "fsNotSelected";
  }
  fsDiv.oldValue = v;
  postChange( event, "fontScaleIndex",   v ) 
};






function mouseUpInSettings( event )  // This even handler catches clicks and mouseeUps on the setting menu that are not on menu controls.
{                                    // This prevents the clicks from reaching parents who are waiting for a click to close the settings menu.
  event.stopPropagation();
  // okToHideDropdowns = false;   this line probably should never have been in the code.  Left as a clue if the reson for it surfaces.  ???
};


//  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^  END OF SETTINGS MENU EVENT HANDLERS  ^^^^^^^^^^^^^^^^^^^^^^^^^
// ===========================================================================================================














//                    ******************************************************************
//                                       CONTENT OF EMPTY PAGE
//                    ******************************************************************



function getContentOfEmptyPage(  )
{
  var s = allSubtopics[currentSubtopic];
  var short;
  var long;
  var t = s.text[language];
  var text = `This is a dummy page awaiting the development of content.  
              Once content has been developed, information will be presented 
              here about ` + t + ".  ";
  var text = text + ` During development of this web site, dummy pages like this 
                      let our engineers test navigation to pages that our content 
                      experts have not yet had an opportunity to write.`  ;

  short = `<div id='short' style="position: absolute; top: 0px; left: 0px; visibility: hidden;">
               <h1>${t}</h1><p>This is the short version of this page. ${text}</p></div>`;

  long = `<div id='long' style="position: absolute; top: 0px; left: 0px; visibility: hidden;">
               <h1>${t}</h1><p>This is the long version of this page. ${text}${text}</p><p>${text}${text}</p></div>`;

  return `<div style="position: relative; left:0px; top:0px;" class="tight">
             ${short}
             ${long}
             <div id="visibleArea" class="tight">Short of long version goes here</div>
           </div>`;
};









function inMapModeOnPageWithMap(){return  mapMode && allSubtopics[currentSubtopic].x > 0 }



function noFloorPlanAllowed(){ return (   (currentHref != "zoomFP") 
                                       && (   onAuxPage || onHomePage 
                                            || (allSubtopics[currentSubtopic].x == 0) || showEditorsVersion )) };


//                                                  =========================================================
//                                                  ================        FLOOR PLAN         ==============
//                                                  =========================================================
function drawFloorPlan( renderWidth )
{
  if ( noFloorPlanAllowed() )
  {
    // then this page is not associated with a position on the map of the floor plan.  Do not draw a map or map button.
    return "";
  };

  if (currentHref=="zoomFP")
  { 
    renderWidth = parseInt(contentDiv.clientWidth);
    contentDiv.style=`padding-left: 0px; padding-right: 0px`;
    contentDiv.innerHTMP=`<div id="floorPlan"></div>` 
  };

  var fpElement = document.getElementById("floorPlan");

  // fpOriginalWidth =  2500;  // width and height of floor plan for floorPlanCode==0
  // fpOriginalHeight=  1667;  // They reverse on 90 degree rotation.

  var fpWidth  = floorPlanCode==0 ? fpOriginalWidth  : fpOriginalHeight;
  var fpHeight = floorPlanCode==0 ? fpOriginalHeight : fpOriginalWidth;

  var greenSpotText;

  var imgSource = floorPlanCode==0 ? fpImageSrc_0 : fpImageSrc_1;
  var rImage    = floorPlanCode==0 ? "rotateL"    : "rotateR";  // image for rotation of FP


  var closingBox;
  var rotatingBox;
  var fp = "";
  var greenCircleDiameter = 50;  //  width of the  green circle image as taken from png file.  in scale of the fPlan image
  var greenCircleRadus = greenCircleDiameter/2;
  var r;

  var renderHeight;
  var scaleFactor;
  var map;       // text of the map element
  var boxFP;
  var boxSpot;
  var boxZoom;
  var boxClose;
  var boxRotate;
  var boxHelp;
  var s = allSubtopics[currentSubtopic]; 

  
  if ( !renderWidth )
  { 
    renderWidth = getInnerWidth(fpElement || contentDiv);
  }

  renderHeight = renderWidth * fpHeight / fpWidth;

  // We are on a page associated with a location in everything below.

  if ( mapMode )
  {
    window.setTimeout(pulseSpotlight,100);  //  Be ready to pulse the green dot once the page is drawn
    // draw the map of the floor plan
    spotCenter = allSubtopics[currentSubtopic];  // has .x and .y members
    scaleFactor = renderWidth  / fpWidth;
    r = scl( greenCircleRadus ) ;    
    closingBox  = boxCoord(fpWidth-101, 0, 100, 100);
    rotatingBox = boxCoord(0, 0, 100, 100);
    helpBox =  boxCoord(fpWidth-168, fpHeight-110, 167, 100);

  
                                            
            
                                              // ************************************
                                              // The  hot-spot MAP of the floor plan.  
                                              // ************************************
    map =  '<map name="spotMap">';
    
    for (let j=0; j < allSubtopics.length; j++)
    {
      var s = allSubtopics[j];
      if ( s.x > 0 )
      {
        map = map 
          +  '<area shape="circle" coords="' 
          +          scaleX(s) + ',' + scaleY(s) + ',' + closestNeighborDistance(s) + '" '
          +    'href="javascript:jumpTo(' + s.index + ')" '
          +    'alt="' + s.text[language] +'">';
      }
    };


    // ____  Build control icons ____

    boxClose  = !(currentHref=="zoomFP");       // Booleans indicating whether icon is active
    boxRotate = !(currentHref=="zoomFP");
    boxZoom   = !( isNarrowScreen || currentHref=="zoomFP");
    boxHelp   = true;



    boxClose  = iconImage( "close", "TR", 150, 150, "close floor plan",     "swapMapOrButtonStates()", boxClose);
    boxRotate = iconImage( rImage,  "TL", 150, 150, "rotate floor plan",    "rotateFloorPlan()",       boxRotate);
    boxZoom   = iconImage( "zoom",  "BL", 225, 150, "zoom in",              "zoomFP()",                boxZoom);
    boxHelp   = iconImage( "help",  "BR", 225, 150, "help with floor plan", "jumpTo('floorPlanHelp')", boxHelp);

          function iconImage( imageName, position, width, height, altText, fun, isActive )  // position is TL, TR, BL. BR.  TL is top left.
          {
           var answer;
           var top =    (position=="TL" || position=="TR") ? " top:0;"    : "";
           var bottom = (position=="BL" || position=="BR") ? " bottom:0;" : "";
           var left =   (position=="TL" || position=="BL") ? " left:0;"   : "";
           var right =  (position=="TR" || position=="BR") ? " right:0;"  : "";
           var click =  isActive ? ` onclick="${fun}" ` : "";
           var cursor = isActive ? " cursor: pointer;"  : "";
           var opacity = ` opacity: ${isActive ? 1 : 0.25};`   ;
           answer =
             `<img src="${URLBase}${VERSION}/icons/${imageName}.png"  alt="${altText}" ${click}
                                 style="position: absolute; ${cursor} ${top} ${bottom} ${left} ${right} ${opacity}
                                 width: ${scl(width)}px; height: ${scl(height)}px;">`; 
            return answer;
          }  //_____________________ end helper function _________________



                                              // ***************************
                                              // The image of the floor plan  
                                              // ***************************

    boxFP = '<img id="fpImage" '
               + 'src="' + URLBase + VERSION + '/photos/' + imgSource + '"  alt="floorPlan" usemap="#spotMap" ' 
               + 'class="tight" '
               + `style="width: ${renderWidth}px; height: ${renderHeight}px;">`;



                                              // ***************************
                                              // The green spot 
                                              // ***************************
    r=r*2; // make the green bigger, now that the map areas are set with sensitivity points of the right size
    boxSpot = "<div id='spotBox' class='tight' style='position:absolute; "
                        + "left:" + (scaleX(spotCenter)-r) + "px; top:" +  (scaleY(spotCenter)-r)  + "px;"
                        + "z-index:2; '>"
               +  '<img id="spotImage" class="tight" src="'  + URLBase  + VERSION + '/icons/greenSpot.png" ' + 'width=' + (2*r)  + 'px">'
         +'</div>';  // End of spotBox

    greenSpotText = `The <img src="${URLBase}${VERSION}/icons/greenSpot.png" width=${1.5*fontWidth}px"> 
                     is at: <i>${allSubtopics[currentSubtopic].text.en}</i>.`


                                             // *** ZOOM control ***
                                                                     // do not use on narrow screen or on zoomFP.html





                                             // *** Wrapping all in a div ****

    fp =  `<div class='tight' id='fpInner'
                    style='position: relative; overflow: hidden;
                    width: ${renderWidth}px; height: ${renderHeight}px;'>` 
              + boxFP  + boxSpot +  map  + boxClose + boxRotate + boxHelp + boxZoom +"</div>"
        +  `<div style="padding-top: 0.5em; padding-bottom: 0.5em; background-color: ${css("routeBGColor")}; color: ${css("routeColor")}">${greenSpotText}</div>`;  

  }
  else 
  {          //                    ****************  BUTTON (in place of FP) *********************
             // we are on a page associated with a location on the map, but are not drawing the map.
             // Rather, put up a button so the user can request the map.
    fp = "<div class='tight'  id='fpInner' style='position: relative; overflow: hidden; float: left; '>"
          +     `<button class='fpButton' onclick='javascript:swapMapOrButtonStates()'>${lingua("fpButton")}</button>`
          + "</div>";
  };

//             *******************  Make the floorplan element and stick it at top of contentDiv *********


  if ( fpElement==null || fpElement==undefined) 
  { fpElement = document.createElement("div");  
    fpElement.classList.add( "floorPlan" );
    fpElement.id = "floorPlan";
    contentDiv.prepend( fpElement )
  }
  fpElement.innerHTML = fp ;


//                           HELPER FUNCTIONS FOR DRAWFLOORPLAN

      function scaleX(coord){return (floorPlanCode==0) ? scl(coord.x) : scl(coord.y) };

      function scaleY(coord){return (floorPlanCode==0) ? scl(coord.y) : scl(fpOriginalWidth - coord.x)};

      function boxCoord(topleftX, topleftY, length, height)  
      {  
          return `"${scl(topleftX)}, ${scl(topleftY)}, ${scl(topleftX + length-1)}, ${scl(topleftY + height-1)}"`;
      }

      function scl(n){ return n * scaleFactor };

      function closestNeighborDistance(thisSubtopic)
      {
        var min=40;  // max allowed map active circle radius for thisSubtopic
        var x = scaleX(thisSubtopic);
        var y = scaleY(thisSubtopic);
        var s;
        for (let j=1; j < allSubtopics.length; j++)
        {
            s = allSubtopics[j];
            if ( s != thisSubtopic && s.x > 0 ){ min = Math.min( min, Math.sqrt(   (x - scaleX(s))**2  
                                                                                 + (y - scaleY(s))**2   )) };
        };
         return min/2-1;
      }
}



function zoomFP(){ jumpTo("zoomFP") }


function swapRouteOrButtonStates()
{
  showRouteInfo = ! showRouteInfo;
  jumpTo( currentHref  );  // reloadd page with new setting
}

function swapMapOrButtonStates()
{
  mapMode = ! mapMode;
  drawFloorPlan();
}

function rotateFloorPlan()
{
  floorPlanCode = 0 + !floorPlanCode;
  drawFloorPlan();
  safeSetTimeout(adjustNavBar,1);
  safeSetTimeout(adjustContentHeight,1);

}


var pulseDirection=1;

function pulseSpot()
{
  var spotImage = document.getElementById("spotImage");
  var step= 0.04;
  if ( spotImage ) 
  {
     if (spotBrightness > .85) 
     {pulseDirection= -1; spotBrighttness=.86} 
     else 
     {
       if (spotBrightness < .45) 
       { pulseDirection=1; spotBrighttness=.44 }
     }
     spotBrightness=spotBrightness+(step*pulseDirection);
     spotImage.style.opacity=spotBrightness;
     window.setTimeout(pulseSpot,100);

  }
};


function pulseSpotlight()  // pulse green spot
{
  var spotImage = window.document.getElementById("spotImage");
  if (spotImage != null && allSubtopics[currentSubtopic].x > 0 )
  {   window.setTimeout(pulseSpot,200);
  }
  else {  window.setTimeout(pulseSpotlight,1000) }
};




// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^  END OF FLOOR PLAN ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
// ==============================================================================================








//                                                  **********************
//                                                  **       AUDIO      **
//                                                  **********************

//__________________________________________________ initialize audio  _____

function initializeAudio()
{
  initializeMusicMachine();
  initializeCommentaryMachine();
}



//__________________________________________________ music _____

                               // Items for the playlist are declared in music.js

// __ music global variables ___
    var musicTrackIndex = 0;
    var musicPosition = 0;
    var musicPlaylist=[];
    

function musicEntry( src, comment, words, attribution )
{
  musicPlaylist[ musicPlaylist.length ] = { src: src, comment: comment, words: words, attribution: attribution };
}

// __ music functions __

function initializeMusicMachine()                               // INITIALIZE MUSIC
{
   musicMachine = document.getElementById('musicMachine');
   if ( musicMachine )
   {
     musicMachine.addEventListener('ended', onMusicTrackEnd);  // To cycle to next song when the current one ends 
     musicMachine.addEventListener('pause', onMusicTrackPause );  // To remember position when music paused.  To resume there
     loadMusicTrack(musicTrackIndex);
     if ( musicStatus=='onButNewPage' ){ musicStatus='onButPaused'; attachListenersToStartAudio() };
   }
}


function startMusic()
{
   musicMachine.addEventListener('play', musicStarted);
   musicMachine.play();
};

function musicStarted()  // called after music is loaded.  Pause immediately if music is on mute
{
   if (musicStatus=="off" ){ musicMachine.pause()  }
   else  { musicStatus="onAndActive" }
}



    function loadMusicTrack(index) 
    {
      musicTrackIndex = index;
      musicMachine.src = `../${VERSION}/music/${musicPlaylist[index].src}`;
      musicMachine.load();
      musicMachine.currentTime = musicPosition;
    }

    function playTrack(index)  // called in musicAttributions.js
    {
      musicPosition=0;  
      musicStatus="onAndActive";
      loadMusicTrack(index)
      musicMachine.play();
      audioRefreshScreen();
    };  

    
    function saveCurrentMusicPosition() 
    {
      musicPosition = musicMachine.currentTime;
    }

    function musicPlayFromPosition(seconds) 
    {
      if (musicMachine.readyState >= 1)  // Ensure metadata is loaded
      { musicMachine.currentTime = seconds;
        musicMachine.play();
      } 
      else { console.log("Audio not yet loaded.") }
    }


   //  === AUDIO CALLBACKS ===
    // TRACK ENDED  
         function onMusicTrackEnd()
         {
           musicTrackIndex = (musicTrackIndex + 1) % musicPlaylist.length;
           musicPosition = 0;
           loadMusicTrack(musicTrackIndex);
           musicMachine.play();
         }

    // TRACK PAUSED
         function onMusicTrackPause(){ musicPosition = musicMachine.currentTime };  // note the time, to resume

    // ______ end of audio callbacks _________


//                                                                ____  AUTO PLAY ___
// ________ Functionns reelated to AUTO-PLAY of music
               // If the user turns on music, then advances to a new page, we want to keep the music running.
               // But browsers force the music off when a new page loads.  We look for any excuse to turn it back on.
               // Excuses are user-initiated events.


var musicTriggerEvents = ['click', 'keydown', 'mousedown', 'pointerdown', 'touchstart'];


function unlockAndPlayAudio(event) // callback function to turn on audio.  To be attached to events.
{
  if (musicMachine) 
  {
    if ( event.target.id == 'speaker' ){removeAudioTriggers(); return };  //user has clicked on the audio-speaker icon. 
 
    // Attempt to play the audio file
    musicMachine.play()
      .then(() => {
        log(`musicMachine playing via event: ${event.type}`);
        removeAudioTriggers();
        musicStatus='onAndActive';
        audioRefreshScreen(); // Refresh icon on toolbar.
      })
      .catch(error => {
        // Safe check if a non-qualifying system event accidentally slipped through
        log("Playback prevented by browser policy:", error);
      });
  }
}



function attachListenersToStartAudio()
{
  musicTriggerEvents.forEach(type => {
    window.addEventListener(type, unlockAndPlayAudio, { 
      capture: true, // Catches the event before any child elements block it
    });
  });
}

// Helper to remove any remaining listeners once playback starts
function removeAudioTriggers() 
{
  musicTriggerEvents.forEach(type => {
    window.removeEventListener(type, unlockAndPlayAudio, { capture: true });
  });
}


// _________________________________________________                  ____________________________
//_______________________________________________    COMMENTARY AUDIO    _________________________
//________________________________________________________________________________________________

function initializeCommentaryMachine()
{
   if('speechSynthesis' in window )
   {
       commentaryMachine  = window.speechSynthesis;
       utteranceObj       = new SpeechSynthesisUtterance();
       utteranceObj.onend = readNextText;
       utteranceObj.onerror = utteranceError;
       getPageText();
       textsToReadIndex = 0;
    }
    else {commentaryStatus = "noMachine" };
}

function utteranceError(event){ error("UTTERANCE ERROR =" + event.error ) };


function readCurrentText()
{
  commentaryStatus="onAndActive";
  utteranceObj.text = textsToRead[textsToReadIndex];
  commentaryMachine.speak( utteranceObj );
}



function readNextText()
{
  textsToReadIndex++;
  turnCommentaryOff();
  if ( textsToReadIndex < textsToRead.length ){ commentaryStatus="onAndActive"; readCurrentText() }
}

function turnCommentaryOff()
{ 
   commentaryMachine.pause();
   commentaryMachine.cancel(); 
   commentaryStatus="off";
}


function getPageText()
{
  var container;
  var tag;
  var eShort = document.getElementById("short");
  var eLong  = document.getElementById("long" );
  if ( !onHomePage && (typeof eShort == "object") && (typeof eLong == "object") && (eShort != null) && (eLong != null))
       { container = longVersion ? eLong : eShort;}
  else { container = contentDiv;  };

  textsToRead = [];
  getElementText( container, true );
}
  
function getElementText( e, divAllowed )
{
    var children;
    tag = e.tagName;;
    if ( ["H1", "H2", "P", "LI"].includes( tag ) ) { textsToRead.push( scrubLinks( e.innerHTML )) };
    if ( tag == "UL" || (divAllowed && (tag == "DIV")))
    {
       children = e.children;
       for (let j=0; j<children.length; j++){ getElementText( children[j], false ) };
    }
}

function scrubLinks( text )  // Purges <...> constructions from text so that text can be read aloud.
{                            // Expects only <a href> links embedded in paragraphs
  return text.replace(  /<[^>]*>/gi  , "");  // regular expression looks for <...> multiple times
}


//__________________________________________________ event handlers _____

//                                                  *******************************************
//                                                  **       AUDIO BUTTON EVENT HANDLERS     **
//                                                  *******************************************

function handleAudioButton( event )  // button is an off-on toggle
{
  var str = "";
  event.stopPropagation();

  if ( generalAudioOn() )                             
  {                         // ____ audio is on.  Turn it off ____
    turnAllAudioOff();
    audioRefreshScreen();
    return;
  }
  else
  {                         // ____ audio is off.  Ask what to turn on  ____

    if ( commentaryStatus == "onButPaused" )
    {
      str = str + touchControl( lingua("resumeCommentary"),  'resumeCommentary()' );
      str = str + touchControl( lingua("restartCommentary"), 'startCommentary()'  );
    }
    else
    {
      str = str + touchControl( lingua("startCommentary"), 'startCommentary()' );
    }

    if ( musicStatus == "onButPaused" || musicStatus == "onButNewPage")
    {
      str = str + touchControl( lingua("resumeMusic"),  'resumeMusic()'  );
      str = str + touchControl( lingua("restartMusic"), 'restartMusic()' );
    }
    else
    {
      str = str + touchControl( lingua("playMusic"), 'playMusic()' );
    }
    str = str + touchControl( "View Music Attributions", 'jumpTo("musicAttributions", true)');
    audioRefreshScreen();

    str =  `<div style='position:absolute; top: -5px; right: 0px'>${xCancel}</div><br>`
           + str + touchControl( lingua("cancel"), 'cancleAudioMenu()' );

    useSettingsDiv( event, str )
  };
}



function touchControl( text, action ) // modify code (exchange lines) to put up buttons or aHref
{
  return `<a href='javascript: ${action}'>${text}</a><br>`;
  return `<button onclick='javascript: ${action}' style='display: block'>${text}</button><br>`;
}


function turnAllAudioOff()
{                      
    if (haveComentaryMachine() && commentaryStatus=="onAndActive")
    {
      turnCommentaryOff();
      commentaryStatus = "onButPaused";
    };
    if ( musicStatus=="onAndActive")
    {
        musicMachine.pause();     
        musicStatus = "onButPaused";
    }
}


function resumeCommentary() { readCurrentText(); audioRefreshScreen()};
function startCommentary()  { textsToReadIndex = 0; readCurrentText(); audioRefreshScreen()};
function resumeMusic() { musicStatus="onAndActive"; musicMachine.play(); audioRefreshScreen() };
function restartMusic(){ musicStatus="onAndActive"; musicMachine.currentTime=0; musicMachine.play(); audioRefreshScreen() };
function playMusic()   { musicStatus="onAndActive";  musicMachine.play(); audioRefreshScreen() };



function cancleAudioMenu() {audioRefreshScreen() };

function generalAudioOn()
{ 
 x =( (commentaryStatus=="onAndActive") || (musicStatus=="onAndActive") )
 return x;
};

function haveComentaryMachine(){ return ( typeof commentaryMachine == "object" ) }

function audioRefreshScreen()
{
  var speaker;
  hideDropdownLists();
  speaker = document.getElementById('speaker');
  speaker.src = URLBase + VERSION + "/icons/"  + (generalAudioOn() ? "audioOn.png" : "audioOff.png");
}


//                                   END OF AUDIO
// ==================================================================================================================================





// ==================================================================================================================================

// ==================================================================================================================================





//                                                =========================================
//                                                ===   FUNCTIONS THAT CREATE PAGES   =====
//                                                =========================================

function initialize()
{
     // -------------------------------------------
     //    This is where all guide pages start.
     // -------------------------------------------

notification(" INITIALIZE " + tStampStr());

  // Find the root of the current url and where the base-level .js files are stored
  var base_root = onIndexPage() ? "" : "../";
  var base_js = base_root + VERSION + "/";
  var vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0)
  var vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0)
  var bground="";

  
  // Put up a background to indicate that we are working, if previous page took a long time to load.
  if ( getLatency() > 1000 ){ bground = `background-image: url('${base_root}${VERSION}/photos/workersHaul.jpg');` };
 
  document.body.innerHTML = 
      `<div class="content glass" id="content" onmouseup='hideDropdownLists()'
            style="${bground} width:${vw}px; height:${vh}0px">
         <br>&nbsp;&nbsp;&nbsp;Guide
       </div>`;
 


  //appendStyleSheet("s", ".content{opacity:0}");

  addJS(`${base_js}glossary.js`);
  addJS(`${base_js}outline.js`);
  addJS(`${base_js}photos.js`);
  addJS(`${base_js}music.js`);
  addJS(`${base_js}footer.js` );
  addJS(`${base_js}popUp.js`);
  window.onload = finishNormalPage;
  window.addEventListener('popstate', (event) => 
    {   log("EVENT: popstate.  page=" + document.location, event.state);
        log("EVENT: Ending initialize in guide.js"+ tStampStr());
    });
};





function tStampStr() // return string showing current time as a timestamp and ellapsed time from page start
{
  if ( !startTime ){startTime = Date.now()};
  var now = Date.now();
  var delta = now-startTime;
  return " " + now + " " + delta;
}

function addJS( src )
{
  var script = document.createElement('script');
  document.head.appendChild(script); 
  script.src = src ;
}



var auxFileRollCall = { popUp: false, glossary: false, outline: false, photos: false, footer: false, music: false };

function logResourceFileLoaded( fileName )  // returns true if all files in auxFileRollCall are loaded.
{
  auxFileRollCall[ fileName ] = true;
  for( var x in auxFileRollCall ){ if( ! auxFileRollCall[x] ){return false} }
  return true;
}


var delayCount=0;





function finishNormalPage()      // This is the window.onload event handler.
{

  notification("EVENT: window.onload.  Calling finishNormalPage at " + tStampStr());
  var e;
  var viewportHeight =  window.innerHeight|| document.documentElement.clientHeight|| document.body.clientHeight;
  var viewportWidth  =  window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;

 
  if ( logResourceFileLoaded("dummy") ) { reallyFinishlPage(); return };

  // else aux .js files must not have had time to load.  Wait for them
  if ( delayCount > 30 ){ alert( "Some necessary files for Chartres Guide are not currently available" ); return }
  setTimeout( finishNormalPage, 100);
  delayCount++;
}



function onIndexPage()
{ 
  if (document.URL.indexOf( ".html" ) < 0 ){ return true };  // A url to a folder, such as "chartresGuide.com/", expecting to default to index.html
  if (document.URL.indexOf( "index.html" ) >= 0) {return true}
  return false
}



function reallyFinishlPage()
{
   var charactersPerLine;
   var e;
   var eLong;
   var eShort;
   var fontWidthToHeightRatio;
   var script;


   findURLParts();


   if ( currentSubtopic == 0 || currentSubtopic=="#" ){ currentSubtopic = subtopicNumberFromHref( currentHref )};
   

//     ______________ The outline has been loaded.  Open folders to current subtopic  ________________
//
   openFoldersContainingST( allSubtopics[currentSubtopic] );
   definePopups(); // must wait until outline loaded

//                           ______ index.html exceptions _______
//
   if (onIndexPage())
   {                // we are on the index page.  Just preload images and get out
     URLBase="";
     setTimeout(preloadGuideImages, 500);
     runIndexPage();  // Defined in  index.html
     return;
   }

//                            _____ Get parameters from url  _____
//
   if (allSubtopics.length == 0) { error( "ERROR. In initialize().  After writing head, outline.js has not been run."); return }; 
   document.documentElement.setAttribute('lang', language.toLowerCase());  // so text-to-speech engines know what language is being used
   if (currentSubtopic){document.title = "Chartres: " + allSubtopics[currentSubtopic].text[language]};


//                           _______ Allow the <body> to display. ________
//
//                     <body> has been hidden to prevent showing half-baked contents.
//                     Must be allowed to show for size calculations below to work.
   document.body.style.display="block";  // not blocked from view but displayed as a block/rectangle


  setFavicon();


//                            _____ Get contentDiv  _____
//
  contentDiv = window.document.getElementById("content");
  contentDiv.opacity=0;

//                          __________ show the side Bar if wide display __________
//
    makeSidebar();




//                            _____ Calculate sizes then create style sheets  _____
//
   fontWidthToHeightRatio = 0.5;  // approximately correct for most fonts.
   charactersPerLine = 80;      // max width of a line of text for easy reading, as expressed in characters.
   nativeFont_EM_inPX  = parseFloat( getComputedStyle( window.document.body )['font-size'] ); // recomputed in case unavailable earlier
       // Note for below: viewportWidth/charactersPerLine computes the width of characters.
       // Dividing by fontWidthToHeightRatio yields the character height.
   widthImpliedFontSize = viewportWidth/(charactersPerLine*fontWidthToHeightRatio); 

                 // adjustedFontSize becomes the font size for <body>,
                 // Impacts sizes set by "em" units based from  <body>.
                 // Sizes set by "px" or by an size calculated by "em" based on a "px" parent
                 // will not be impacted.
   adjustedFontSize = autoFont ? Math.max( nativeFont_EM_inPX, widthImpliedFontSize )
                                  : nativeFont_EM_inPX * fontScale[ fontScaleIndex ];
   //navBarFontSize = Math.max( 1.2*nativeFont_EM_inPX, 0.5*Math.min(widthImpliedFontSize,  adjustedFontSize));
   navBarFontSize =   Math.min( 1.5*nativeFont_EM_inPX,  adjustedFontSize);

     // Math.max( 1.2*nativeFont_EM_inPX, widthImpliedFontSize,  adjustedFontSize);
   fontWidth = adjustedFontSize * fontWidthToHeightRatio;
   maxLineWidth = charactersPerLine * fontWidth;

   setStyleSheet();



//             ________ contentDiv adjustments _____________
//
  contentDiv.style.backgroundImage = 'none';  // get rid of fig leaf (image of men working)
  contentDiv.style.height = "auto";  // was originally tall to show ig leaf (workers)
  contentDiv.style.margin = "auto"
 
  contentDiv.style.width = (contentDiv.clientWidth-20) + "px";
  
if ( isWideScreen && pageType!="topic" )  // Have wide screen but no scrollbar.  Need wide padding
  {

  }
  else
  {
    
  }

var divWidth;

//                            _____________________  Center non-home pages  _____
//

if( currentHref!="topicSelect" ){useFullWidth=true};
   if (  !onHomePage && !forceFullScreen )  // <<<<<<<<<<<<<<<<<<<<<<<<< forceFullScreen may not yet be set.     ?????
   {
     if ( isWideScreen && pageType!="topic" && currentHref!="enlarge" && currentHref!="topicSelect")  // Have wide screen but no sidebar.  Need wide padding
     {
        divWidth = 0.666 * parseInt(contentDiv.clientWidth);
        contentDiv.style.width = divWidth + "px";
        contentDivPadding = Math.round( (divWidth - maxLineWidth)/2 ); 
     }
     else
     {
        divWidth = parseInt(contentDiv.clientWidth);
        contentDivPadding = useFullWidth ? 20 : Math.max( 2*fontWidth, Math.round( (divWidth - maxLineWidth)/2 ));  
        contentDiv.style.paddingLeft  = "" + contentDivPadding + "px";
        contentDiv.style.paddingRight = "" + contentDivPadding + "px";
        contentDivDisplayWidth = parseInt(contentDiv.clientWidth) - 2*contentDivPadding;
          // NOTE: it is important to set contentDivDisplayWidth before the page gets long enough to force a scrollbar
     }
    }






//                                        === MAIN CONTENT ===
//                         _________ Fill contentDiv with data from .js file  _______
//
//            The page content may be coming from a .js file rather than from the .html file.
//            The html content is normally the value of pageContentString, as set by the js file.
//            But if pageContentString == "function", then run pageContentFunction() to get the page content.
//            pageContentFunction must be defined by the page's .js file.
//
              //  use the name of the page to load the corresponding js file with the actual content.
              //  This  happens async.
  script = document.createElement('script');
  script.onload = onLoadScript4page;
  script.src = `${URLBase}${VERSION}/${language}js/${currentHref}.js` ;
  document.head.appendChild(script); // js for the page will load and execute



//                            _____ If on an empty page, add dummy content  _____
//
   if ( onEmptyPage || (contentDiv.innerHTML.indexOf("<!--    This page really is empty  -->")>0)) 
   {contentDiv.innerHTML = getContentOfEmptyPage() };  
 

//                            _____________________  Add Banner/navigation bar  _____
//
   if ( showEditorsVersion ) 
   { // stick in a button to back up
     e = document.createElement("div");
     e.innerHTML=`<button style="float:right" onclick="history.back()">Go Back</button>`
     document.body.insertBefore(e, document.body.firstChild)

     e = document.createElement("div");
     e.id = "topnav";
     e.innerHTML=`<hr>${document.URL}<hr>`
     contentDiv.insertBefore(e, contentDiv.firstChild);
   }
   else  // on ordinary page
   {  
     document.body.prepend( navBar() );
   }
   setTimeout(adjustNavBar, 10)





   okToRenderPhotoTags = true;
   document.documentElement.scrollTop = 0;
   document.body.scrollTop = 0;






//                            _____ If on page associated with position on map, draw floor plan  _____
//
   if (  allSubtopics[currentSubtopic].x != 0 )
   {  
      drawFloorPlan();
   }


//                    ____  Show long or short version if alternatives are available  _____
//                               and provide buttons to flip between versions

    pickContentVersion()


//                          __________ show the footer  __________
//
    if ( !(onHomePage && homePageNumber==1) && (! showEditorsVersion) )
    { 
      if ( contentDiv != undefined)
      {
                // Forces content to extend beyond last floating object.  
                // Prevents footer from being rendered too high, overwriting content.
         var wrapper = document.createElement('div');
         wrapper.innerHTML= 
              `<div class='clear' style="borderColor: red; borderWidth;2px"></div>` ;
         contentDiv.appendChild(wrapper);
      }; 
      footer();
    };


//                            _____  misc. cleanup work  _____
//
   doPostponedTags();
   specialCharacterCorrecton();

   window.addEventListener('resize', debounce(handleResizeEnd, 200));

   limitSelectAllToContentDiv();  // Ctrl-A only selects the contentDiv, not the headers and footers and hidden images
   
   if ( ! showEditorsVersion )
   {
     document.body.addEventListener('click', hideDropdownListsEvent); 
     document.getElementById( 'settings' ).addEventListener('click',   noPropagation); 
     document.getElementById( 'settings' ).addEventListener('mouseup', noPropagation); 
     if (css("glass")=="yes"){contentDiv.style.backgroundImage="url(../69/darkGlass.jpg)"}  // HACK!!! Because is now working when declared in style sheet
   }


   guideJSFinished = true;


   document.dispatchEvent(new Event("guideJSFinished"));
        // Pages with code that should execute only after guideJSFinished should listen for this event with:
        // document.addEventListener("guideJSFinished", () => { console.log("EVENT: guideJSFinished event has triggered") });


   whenSettled( initializeAudio    );
   whenSettled( pickContentVersion );
   whenSettled( adjustContentWidth );
   whenSettled( adjustContentHeight);
   whenSettled( onQuiescence       );

   whenSettled( photoMarginAdjust );
   whenSettled( removeEmptyFloorPlan );

   whenSettled( scrollToAnchor ); // If the page has an anchor, scroll to it after page settles
   whenSettled( historyScroll ); // but historic scrool overrides
   whenSettled( setSidebarBackground ); // <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

   //  preload the card images for the pictorial home view to get/keep them in the cache
   if ( !showEditorsVersion ){ whenSettled(preloadGuideImages) }; 

   whenSettled( KenBurns_1);

  
  if ( useAuxOverlay ){ addAuxOverlay() };

  // Be ready to call onPageClose to store session parameters when user transitions to a new page.
  // Because the events may be unreliable on some browsers, associate the code with several events.
  window.addEventListener('beforeunload',      onPageClose);
  window.addEventListener('unload',            onPageClose);
  window.addEventListener('pagehide',          onPageClose);
  window.addEventListener('visibilitychange ', onPageClose);



};

// ---------------------------------- End of reallyFinishlPage() -------------------------------------------------------
// ----------------------------------------------------------------------------------------------------------------------








function onGuideJSFinished(fun)  // used by .js files for individual pages to run functions after all core guide js has run.
{
 if ( guideJSFinished ){ fun() }
   else {document.addEventListener("guideJSFinished",  fun);}  
}



function onLoadScript4page()  // Called on the event of the successful loading of a .js file defining content of a particular page
{
  notification("=== LOADING JS FILE PARTICULAR TO THIS PAGE ===");;
  var x;
  if(  "pageContentString" in window )
   {
      if ( (typeof pageContentString) == "string") 
      {
         if ( pageContentString == "function") 
         {  x = pageContentFunction();
            if ( x ){contentDiv.innerHTML = x} // else the .js for the page does direct manipulation of the DOM
         }
         else 
         { contentDiv.innerHTML = pageContentString }
      };
   }
}



function pickContentVersion()
{
//                    ____  Show long or short version if alternatives are available  _____
//                               and provide buttons to flip between versions

    var eShort = document.getElementById("short");
    var eLong  = document.getElementById("long" );
    var b;
    var e;
    if ( !onHomePage && (typeof eShort == "object") && (typeof eLong == "object") && (eShort != null) && (eLong != null))
    { 
      b = `<button class='fpButton' onclick='javascript:long()' >${lingua("versionLong")}</button>`;
      e = document.createElement("div");
      e.innerHTML = b;
      eShort.prepend( e );
      eShort.append(linkNextTopic());

      b = `<button class='fpButton' onclick='javascript:short()' >${lingua("versionShort")}</button>`;
      e = document.createElement("div");
      e.innerHTML = b;
      eLong.prepend( e );
      eLong.append(linkNextTopic());

      if ( longVersion ){ long()  } else { short() };
     }
     else
     {
       if ( !onHomePage && !onAuxPage ){contentDiv.append(linkNextTopic())};
     }
}


function addAuxOverlay()
{
  auxOverlay = document.createElement('div');
  contentDiv.appendChild(auxOverlay);
  auxOverlay.outerHTML = `<div id="auxOverlay" 
                            style="position:absolute; top:0;  left:15px; background-color:#CCFFCC;" >
                         A<br>b<br>c<br>d<br>e<br>f<br>gXXXXX <br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br> ZZZZ
                       </div>`;

  auxOverlay = document.getElementById("auxOverlay");
  setTimeout(adjustAuxOverlay, 10)
}


function showAuxOverlay(){auxOverlay.style.display = "block"}  // show as a block (not blocking the display)
function hideAusOverlay(){  auxOverlay.style.display = "none" }


function removeEmptyFloorPlan()  // A <route-> tag on a page (eg crypt) that has no X-Y coordinate could 
{                                // create a false floorPlan <div>, which should be removed.
  var fpElement = document.getElementById("floorPlan");
  if ( fpElement  && (fpElement.children.length = 0) ){fpElement.remove()}
}



function setFavicon() // insert favicon in URL display are of browser
{
  var link = document.querySelector("link[rel~='icon']");
  
  // If no favicon exists, create a new link element
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  
  // Update the type and the URL path of the favicon
  link.type = 'image/png';
  link.href = `${URLBase}${VERSION}/icons/favicon.png`;
}











function makeSidebar() // Replaces normal contentDiv with a wideDiv containing a sidebar at left and old content at right
{
  var parent;
  var wideDiv;
  var topicObject;
  var fpAndRoute;
  var availableWidth = window.innerWidth -20; // 20 is a max width for scroll bar
  if ( isWideScreen && pageType=="topic" )
  {
    notification("HAVE SIDEBAR");
    parent = contentDiv.parentNode;
    wideDiv = document.createElement("div");
    wideDiv.id = "wide";

    sideBarDiv = document.createElement("div");
    sideBarDiv.id = "sideBar";
    sideBarDiv.className = "sidebarClass";
    topicObject = allSubtopics[stOfRecord].topic;

    // Insert wideDiv where contentDiv used to be
    parent.replaceChild(wideDiv, contentDiv);

    // Add sidebar and contentDiv into wide
    wide.appendChild(sideBarDiv);
    wide.appendChild(contentDiv);

    // Apply layout styles so the sidebar will be as tall as the content
    wideDiv.style.display = "flex";
    wideDiv.style.width = "100%";

    sideBarDiv.style.width = 0.3333*availableWidth + "px";
    sideBarDiv.style.paddingLeft = "0.5em";
    sideBarDiv.style.paddingRight = "0.5em";
    sideBarDiv.style.borderStyle= "none solid none none";
    sideBarDiv.style.borderColor= css("contentFontColor");
    sideBarDiv.style.borderWidth = "2px"

    contentDiv.style.width =  0.6666*availableWidth + "px";


    // prevent overflow issues
    sideBarDiv.style.boxSizing = "border-box";
    contentDiv.style.boxSizing = "border-box";


    // _______  Content of sidebar _______
     fpAndRoute = `
       <div id="floorPlan" style="width:100%"></div>
       <div style="clear:both; height:1em; "></div>
       <div id="routeTop" style="width:100%"></div>
       <br><br>`;

    sideBarDiv.innerHTML = 
      `<br><br>
       ${noFloorPlanAllowed() ? "" : fpAndRoute}
       <div id='menu' class="sideBarMenu" width="100%" style="font-size: 80%; background-color: #CCFFCC">
          <div style="text-align: center; font-size: 200%; padding-bottom: 0.5em;">
              <br>Menu</b>
          </div>
          ${getTopicList()}
       </div>
       <div id="routeBottom"></div>`
    //safeSetTimeout(setSidebarBackground, 1);
  }
  else {notification("NO SIDEBAR")}
}





function sendToBottom(divId) // send element with this devId to the bottom of its parent
{
    var divElement = document.getElementById(divId)
    if (!divElement || !divElement.parentElement) return;

    var parent = divElement.parentElement;

    // Reset any previous margin so measurements are accurate
    divElement.style.marginTop = "0px";

    var parentHeight = parent.scrollHeight;
    var elementHeight = divElement.offsetHeight;
    var offsetTop = divElement.offsetTop;

    // Space remaining below the element
    var remainingSpace = parentHeight - (offsetTop + elementHeight);
    divElement.style.marginTop = Math.max( remainingSpace, 10 ) + "px";
}


var setSBBGattempts=0;
function setSidebarBackground()
{
  if ( !sidebarGlass ){return};
  setSBBGattempts++;
  if (setSBBGattempts>5){return}; // give up
  var bPhotos = 
     ["axialWindow", "anneMary",  "becketMurder", "belleVerriere", "belleVerriere12th", "builders1",  
      "builders2_w38", "catherineWheel", "charle_w7", "charlemagneAtAix", "christSouthRose", "cultOfCarts", "eustance_whole", "eustace_converts", 
      "infancy", "julien_W21", "lifeOfChrist_all", "lubinBelt", "maryStory", "miraclesWin_bishops", "northRoseAndLancets", 
      "passionWin_all", "rose_W122", "samaritain", "sMartinCloak", "sMartinWnd", "solomonOverJeroboam", "southRoseAndLancets", 
      "treeJesse", "w0top", "w43", "westRose", "zodiac"];

  var bPhotosCanonical=[];
  for (let i = 0; i<bPhotos.length; i++){bPhotosCanonical.push(getCanonicalKey(bPhotos[i]))};
  bPhotos = bPhotosCanonical;

  var pObjects=[];
  for (let i = 0; i<bPhotos.length; i++){pObjects.push(PHOTOS[getCanonicalKey(bPhotos[i])])};

  
  for (let i = 0; i<bPhotos.length; i++)
  {
    if (!PHOTOS[bPhotos[i]] ){ log("Found bad photo=", bPhotos[i]); setTimeout(setSidebarBackground, 500); return};
  }


  var divElement = document.getElementById("sideBar");
  if ( divElement ){  setBackground(divElement, bPhotos);}
}


function setBackground(divElement, bPhotos) // background of <div> divElement becomes a column of div-width photos stacked vertically
{                                           // bPhotos is an array of photo names to use in the background.
    // Get the current pixel dimensions of divElement
    var divWidth = divElement.clientWidth;
    var divHeight = divElement.clientHeight;
    var pIndex;
    var maxNumberOfPhotos = 5;  //  Limits the number of big images to transmit.  Will do repeats of older images after.
    var safetyLimit=20;         // max number of images and image repitions in background.  Prevents run-aways.
    var safetyCount=0;
    var currentTopOffset = 0;
    var backgroundImages = [];
    var backgroundPositions = [];
    var backgroundSizes = [];
    var backgroundRepeats = [];
    var usedPhotos = [];
    var nextPhoto;
    var pObject;
    //  Loop and pack images until the total height of the div is covered
    while ( (currentTopOffset < divHeight) && (bPhotos.length > 0) )
    {
        safetyCount++;
        if ( safetyCount>20 ){log("BREAK BREAK BREAK BREAK BREAK BREAK "); break;};

        // Pick a random photo from the array
        pIndex = Math.floor(Math.random() * bPhotos.length);
        nextPhoto = bPhotos[pIndex];

        pObject = PHOTOS[nextPhoto];
        
        if (!pObject){log("bad pObject. pIndex=", pIndex, nextPhoto); continue;} // Safety check in case photo doesn't exist
        if ( usedPhotos.includes( nextPhoto ) ){log("used photo"); continue;}
        usedPhotos.push( nextPhoto );
        if ( usedPhotos.length >= maxNumberOfPhotos ) // then reuse the photos already in hand rather than fetching more.
        {
          bPhotos = usedPhotos;
          usedPhotos = [];
        }

        // Calculate how tall this photo will render on screen
        var photoHeight = divWidth * pObject.hwRatio;

        // Push the configuration strings into the arrays
        backgroundImages.push(`url('../${VERSION}/photos/${pObject.src}')`);
        backgroundPositions.push(`left 0px top ${currentTopOffset}px`);
        backgroundSizes.push(`100% auto`);
        backgroundRepeats.push(`no-repeat`);

        // Move the cursor down by the height of this image for the next loop iteration
        currentTopOffset = currentTopOffset + photoHeight;
    }

    // Apply the final joined, comma-separated lists to the element's style
    divElement.style.backgroundImage = backgroundImages.join(', ');
    divElement.style.backgroundPosition = backgroundPositions.join(', ');
    divElement.style.backgroundSize = backgroundSizes.join(', ');
    divElement.style.backgroundRepeat = backgroundRepeats.join(', ');
}




function getInnerWidth(dElement)  // width of an element less margin, border and padding
{
  if (dElement==contentDiv){return contentDivDisplayWidth};  // special case to avoid doublecounting v scrollbar width

  var style = getComputedStyle(dElement);
  var w =
    dElement.getBoundingClientRect().width
    - parseFloat(style.paddingLeft)
    - parseFloat(style.paddingRight)
    - parseFloat(style.borderLeftWidth)
    - parseFloat(style.borderRightWidth);
  return w;
}







  


function historyScroll()  // used to restore users position on old page he backs into using backup button
{
  var state = window.history.state;
  if ( state ){ window.scrollTo( state.scrollX, state.scrollY ) };
}



function limitSelectAllToContentDiv()  // If a user copies a page, copy just the content Div
{ 
  document.addEventListener('keydown', handlerForKeydownEvent)
};

function handlerForKeydownEvent(e)
{
    var selection;
    var range;
    
    if ((e.ctrlKey || e.metaKey) && e.key === 'a') // Checks for Ctrl+A (Windows/Linux) or Cmd+A (macOS)
    {
        e.preventDefault(); // Prevent the default browser "select all" from selecting the whole page
        range = document.createRange();
        range.selectNodeContents(contentDiv); // Select all elements within the content div

        selection = window.getSelection();
        selection.removeAllRanges(); // Clear any existing selections
        selection.addRange(range);   // Add the new range (the content Div) to the (null) selections
     }
}





function specialCharacterCorrecton(){ specialCharacterCorrecton2( document.body ) };


function specialCharacterCorrecton2( node )
{
  if (node.nodeName === "#text") 
  {
    var nodeVal = node.nodeValue;
    var fixed;
    if (nodeVal) 
    {
      fixed = fixSpecialCharacters( nodeVal );
      if ( fixed != nodeVal )
      {
        node.nodeValue = fixed;
      }
    }
    return;
  }
  node.childNodes.forEach((childNode) => { specialCharacterCorrecton2( childNode ) } );
}



function adjustNavBar()
{
  var navBarHeight =  window.document.getElementById("topnav").offsetHeight;
  var wideDiv =  window.document.getElementById("wide");
  var divToMoveDown = wideDiv ? wideDiv : contentDiv;
  divToMoveDown.style.paddingTop = `${navBarHeight }px`;
  if ( useAuxOverlay )
  {
    auxOverlay.style.position = "absolute";
    auxOverlay.style.top = `${navBarHeight + 5}px`;
  }
}

function adjustAuxOverlay()
{
  var navBarHeight =  window.document.getElementById("topnav").offsetHeight;
  var auxOverlay   =  window.document.getElementById("auxOverlay");
  auxOverlay.style.position = "absolute";
  auxOverlay.style.top = `${navBarHeight + 5}px`;
}




function adjustContentHeight( )  // Make content at least long enough to fill the screen.
{
   var footerHeight=getDevHeight("footer");
   contentDiv.style.minHeight = ( viewportHeight - footerHeight +10) + "px";  
        // +10 is to insure a scroll bar so nav bar icons do not jump left and right when pages change
}



function adjustContentWidth()  // makes adjustments to widths in case there is a vertical scrollbar consuming space
{
         return // <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<   DO NOTHING
  var scrollBarWidth = getScrollbarWidth();
  var visibleWidth =  document.documentElement.clientWidth;
  adjusttWidth4elementId("topnav", visibleWidth)
  adjusttWidth4elementId("footer", visibleWidth)
  if ( !isWideScreen )
  {
    adjusttWidth4elementId("content", visibleWidth)

    if ( scrollBarWidth > 0 )
    {
      contentDiv.style.paddingRight = (scrollBarWidth >= contentDivPadding ) ? "0px" : (contentDivPadding - scrollBarWidth) + "px";
    }
  }
  else
  {
    //adjusttWidth4elementId("sideBar", 33.333*visibleWidth);
    //adjusttWidth4elementId("content", 66.666*visibleWidth);
    //document.getElementById("wide").style="width: ${visibleWidth}px;  overflow: hidden;";
  }
  //testWidths();
}

function adjusttWidth4elementId(elementId, width)
{
  var e= document.getElementById( elementId );
  if(e){e.style.width = width + "px"}
  else {log("element not found (in adjusttWidth4elementId):", elementId)}
}

function getScrollbarWidth(){return (window.innerWidth - document.documentElement.clientWidth)}



function testWidths()
{
  log("WIDTHS");
  log("Full width with scrollbar = " + window.innerWidth);
  log("excludes scrollbar = " + document.documentElement.clientWidth);
  log("topnav = " + document.getElementById("topnav").clientWidth, document.getElementById("topnav").scrollWidth);
  log("footer = " + document.getElementById("footer").clientWidth, document.getElementById("footer").scrollWidth);
  log("content = " + document.getElementById("content").clientWidth, document.getElementById("content").scrollWidth);
  if ( isWideScreen && sideBarDiv)
  {
    log("wide = " + document.getElementById("wide").clientWidth, document.getElementById("wide").scrollWidth);
    log("sideBar = " + document.getElementById("sideBar").clientWidth, document.getElementById("sideBar").scrollWidth);
  }
  for (var child of contentDiv.children) {  console.log(child, child.scrollWidth); }
}


function getDevHeight( devId )
{
  var div = document.getElementById( devId );
  return div ? div.clientHeight : 0;
}



function noPropagation( event ){ event.stopPropagation() }




function handleResizeEnd() {
    if (lastWidth == window.outerWidth) {
        return; // Mobile scroll filter
    } 
    if (lastWidth == 0) { 
        return; // Early render filter
    }

    // Update the width tracking for the next resize event
    lastWidth = window.outerWidth;

    // Trigger the reload
    window.location.reload();
}


function debounce(func, delay = 200) 
{
    var timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}



// _________________  SWITCH BETWEEN LONG AND SHORT VERSIONS OF A PAGE  _________________


function long()  // used to switch to long version of a page
{
  longVersion = true;
  showShortOrLong( "long" )
}



function short()  // used to switch to short version of a page
{
  longVersion = false;
  showShortOrLong( "short" )
}


function showShortOrLong( which )  // helper function for short() and long()
{
  document.getElementById("visibleArea").innerHTML = document.getElementById(which).innerHTML;
}

// __________________________________________________________________________________________






function textPage()  // reRenders the page in just text with photos converted to text and no banners
{
  var url = document.URL;
  if ( url.lastIndexOf("?") == -1 ){ url= url + "?" }
  window.location.href = url + ",T=1";
}


// ___________________________ QUIESCENCE _______________________________

// Functions that can wait for async processing to settle

var haveQuiescence = false;
var lastWaitSettled=0;
var lastWaitAssigned=0;


function safeSetTimeout(...args)  // for timers that only work after quiescence
{
  if ( haveQuiescence ){return setTimeout(...args)}
  else {setTimeout(safeSetTimeout, 100, ...args)}
}



function whenSettled(callback, waitIndex) // externally called without a waitIndex
{
    var quietMs = 10;  // wait period between observations
    var timer;
    var observer

    if ( waitIndex==undefined ){ lastWaitAssigned=lastWaitAssigned+1, waitIndex=lastWaitAssigned; };

    // we must wait for all previous calls to whenSettled to resolve before considering this one.
    if( lastWaitSettled != waitIndex-1 ){setTimeout(whenSettled, quietMs, callback, waitIndex);return}

           // all previous top-level calls to whenSettled have been settled.  Now we can do this one.

    timer = setTimeout(done, quietMs);  // set timer to do callback soon if no activity for quietMs
    resetOnObservedActivity();          // Bit if activity is seen, restart the timer

        // end of function per se.  Helper functions below



       function resetOnObservedActivity()  // if activity is observed, restart timer
       {
         observer = new MutationObserver(() => {clearTimeout(timer);
                                                    timer = setTimeout(done, quietMs);
                                                   });
                                  // mutations to track in document. --v
         observer.observe(document, { childList: true, subtree: true, attributes: true });
       }

       function done()
       {
           observer.disconnect();
           lastWaitSettled=waitIndex;
           requestAnimationFrame(() => {requestAnimationFrame(callback)});
       }
}

function onQuiescence()
{
  notification("QUIESCENCE of normal remdering");
  haveQuiescence = true;
  noteLatency();  
}

function noteLatency()
{
    var timeOfRequest = sessionStorage.getItem( "timeStamp" );  // time jump requested on previous page
    var timeOfRequest = timeOfRequest ? parseInt( timeOfRequest ) : startTime;  // backup "startTime" is when this page started executing guide.js
    var latency = Date.now() - timeOfRequest;
    sessionStorage.setItem( "latency",   latency.toString() );  // storing how long this page took to load.
    notification("latency=" + latency);
}

function getLatency()  // returns latency (time from request to the loading of the previous page in ms)
{                      // returns 0  (a short time) if this is the first page being loaded in this tab/window
  var latency = parseInt( sessionStorage.getItem( "latency" ));
  return latency || 0;
}



//                                            =====================================
//                                              FUNCTIONS RELATED TO STYLE SHEETS
//                                            =====================================


function setStyleSheet() { appendStyleSheet("s0", getStyleSheet()) }


function appendStyleSheet(id, content)  // Appends CSS content to the head of the site
{
    if (!document.querySelector("#" + id)) 
    {
        var head = document.head || document.getElementsByTagName("head")[0];
        head.appendChild(createStyleElement(id, content));
    }
}

function createStyleElement(id, content) 
{
    var style = document.createElement("style");
    style.type = "text/css";
    style.id = id;

    if (style.styleSheet) {
        style.styleSheet.cssText = content;
    } 
    else { style.appendChild(document.createTextNode(content));  }
    return style;
}

// ___________________________________________________________________________________________________________________________
//
//                               END OF FUNCTION DEFINITIONS.   
//____________________________________________________________________________________________________________________________










// ___________________________________________________________________________________________________________________________
//
//                              THE STYLE SHEETS
//____________________________________________________________________________________________________________________________





function getStyleSheet( )
{
   var glass = (css("glass")=="yes")  ? "background-image: url('../${VERSION}/darkGlass.jpg') ;   background-size: 100%; "
                                      : "";

                                     // ////////////////////////////////////////////////
                                     //     START OF STYLE SHEET FOR PRINCIPAL STYLES
   var mainStyles =  `



* {
  box-sizing: border-box;
  font-family: Arial, Helvetica, sans-serif;
}

@media print{ body { 
                      margin: 0;
                      padding: 0px;
                      overflow-x: hidden;
                      max-width: 100%;
                      background-color: white;
                      color: green;      /* green so it will stand out as an error */
                      font-size: ${adjustedFontSize}px;
                      #contentarea{ width:100%;}
}}

@media screen {
   body {
     margin: 0;
     padding: 0px;
     overflow-x: hidden;
     max-width: 100%;
     background-color: ${css("bgColor")};
     color: green;      /* green so it will stand out as an error */
     font-size:  ${adjustedFontSize}px;
}}

/* used to scroll anchors to compensate for fixed nav bar  */
.anchor { 
   display: block; 
   position: relative; 
   visibility: hidden; 
   top: -150px;  
  }

button:active {
  box-shadow: 5px 5px 5px #999999;
}

button{
  font-size:         inherit;
  color:             inherit;
  background-color:  inherit;
  padding: 0.25em;
  margin: 0.25em;
  cursor: pointer;
  border-radius: 0.5em;
  border-style: solid;
  border-width: 0.25em;
  border-color:    ${css("contentFontColor")};
}

select{
  font-size:         inherit;
}


h1 {
  text-align: center;
  font-family: Times New Roman, Times, serif;
  font-size: 2em;
}


h2 {
  text-align: left;
  font-family: Times New Roman, Times, serif;
  font-size: 1.5em;
  margin-top: 1.5em;
}



h3 {
  text-align: left;
  font-family: Times New Roman, Times, serif;
  font-size: 1.2em;

}

li {
  margin-bottom: 0.5em;
}

sup { 
   vertical-align: top;
   position: relative;
   top: -0.03em;
   font-size: 0.8em;
}


p::first-letter{
      font-size: 115%;
      font-weight: bold;
}

.clear {
   clear: both;
   border-color: red;
   border-width: 2px;
   width: ${viewportWidth *0.7}px;
}



/* style for glass background */
.glass{
   ${glass}
   color:  ${css("contentFontColor")};
}

.tight{
  border-style: none;
  margin: 0;
  padding: 0;
}


.hanging{
  padding-left: 2em;    /* Push the whole block to the right */
  text-indent: -2em;   /* Pull only the first line back to the left */
  border-style: none;
  margin: 0;
  line-height: 1.0;
}


/*                                             Style the top navigation bar */
.topnav {
  position: ${LetNavbarScroll ? "absolute" : "fixed"};
  box-sizing: border-box;
  top: 0;
  left: 0;
  width: 100%;
  overflow: hidden;
  background-color: ${isNavBarColored ?  (onAuxPage ? "0099EE" : "#0000EE") : "inherit" };
  background-image: ${isNavBarColored ?  (onAuxPage ? `url("../${VERSION}/icons/bannerBackgroundAux.jpg")` : `url("../${VERSION}/icons/bannerBackground.jpg")`) : ""}; 
  color: ${isNavBarColored ?  "#FFFF00" : css("contentFontColor") }; 
  font-size: ${0.8*navBarFontSize}px;
  border-bottom-style: solid;
  border-color: ${css("navbarBorderColor")};
  padding: 5px;
  margin: 0;
  z-index: 4;
}

.topnav div{
  margin: 0;
  padding: 0;
  border-style: none;
}


.topnav a{
  color: ${isNavBarColored ? "#FFFF00" : css("L2A_color_link")};
  text-decoration: none;
}


${touchScreen ? "" :
                       `.topnav a:hover{
                           background-color: #ffcc00; 
                           color: black;
                        }

                        .topnav select:hover{
                           cursor: pointer;
                        }`
}



/*                                             Style the footer bar */
.footer {
  position: relative;box-sizing:
  box-sizing: border-box;
  border-box;
  clear:both;
  background-color: #0000EE;
  background-image:  url("../${VERSION}/icons/bannerBackground.jpg");
  color: white; 
  font-size: ${0.7*navBarFontSize}px;
  border-bottom-style: none;
  padding-top:   3px;
  padding-left:  10px;
  padding-right: 10px;
  padding-bottom: 10px;
  margin: 0px;
  z-index: 3;
}


.footer a{
  color: white;
}


${touchScreen ? "" :
                       `.footer a:hover{
                           background-color: #ffcc00; 
                           color: black;
                        }

                        .footer select:hover{
                           cursor: pointer;
                        }`
}


/*  __________________________________________ ChartrasGuide Lable area      */
.ChartresGuide {
  font-size:  ${1.5*navBarFontSize}px;
  font-family: 'MedievalSharp', cursive; 
  font-weight: 1000";
  color: #FFFFFF;
  padding-left: 0.2em;
  margin: 0;
  padding-bottom: 0;
}

.ChartresGuide img{
   height: 100%;
   margin:  0;
   padding: 0;
}

/* __________________________________________ icons on navigattion bar  */

.navicons {
  float: right; 
}

.navicons img {
  height: 100%; 
  margin-right: 0.25em;
  margin-left: 0px;
}

${touchScreen ? "" :
                        `.navicons img:hover {
                               background-color: #FFCC00;
                               cursor: pointer;
                         }`
}



/* __________________________________________ icons vDot tool for selecting which go on navbar  */

.naviconsVDot {
}

.naviconsVDot img {
  height: ${navBarFontSize}px;
}

${touchScreen ? "" 
              : `.naviconsVDot img:hover {
                               background-color: #FFCC00;
                               cursor: pointer;
                 }`
}




/* ____________________________________   drop downs buttons __________________________________ */

.dropbtn {
  display: inline-block;
  color: white;
  text-align: left;
  font-size: 1.5em;
  height: 0.8em; 
  text-decoration: none;
  margin-left:  1em;
}

.dropbtn img{
    height: 0.8em;
}




/* _____________________________   Topic/Subtopic Outline Displays   __________________ */




.topicListPlacementForHome0 {   /*  use only to POSITION the outline on the home0 page  */
  display: none;
  position: absolute;
  display: block; 
  max-width:  ${viewportWidth *0.8}px;
  left:20px;
  z-index: 5;  /* needs to be greater than the footer's z-index in case outline expands downward */
}


.topicListPlacementNormal {     /*  use only for plcement.  put color, etc., at #topicList  */
  display: none;
  position: fixed; 
  max-height: ${viewportHeight*0.8}px;
  max-width:  ${viewportWidth *0.8}px;
  overflow: auto; 
  z-index: 4;
}



#topicList { 

  background-color: #0000CC;
  color: white;

  border-style: solid;
  border-width: .1em;
  border-color: #FFCC00;

  padding: 1em 1em 1em 1em; 
  min-width: 160px;
  box-shadow: 1em 1em 4em 0px rgba(64, 64, 255, .9);
}

#topicList a{
  color: #FFCC00;
/*  padding: 12px 16px; */
  text-decoration: none;
  display: block;
  text-align: left;
}


${touchScreen ? `#topicList a:active, :focus {
                              background-color: yellow;
                          }`
              :
                         `#topicList a:hover {
                              background-color: yellow;
                          }`
}

${touchScreen ? ""
              :  `#topicList img:hover {
                       background-color: #AAFFAA;
                       cursor: pointer;
                  }`
}

#topicList   select{  
         float: right;  
         background-color: white; 
         color: black;
}

#topicList  div {
  color: white;
  text-decoration: none;
  display: block;
  text-align: left;
}


.negIndent{
  font-size: ${0.6*navBarFontSize}px;
  padding-bottom: 5px;
  line-height: 90%;
}

.negIndent ::first-line{
  font-size: ${0.8*navBarFontSize}px;
  line-height: 90%;
}





/* _____________________________   style for layout settings menu   __________________ */



.settings { 
  display: none;
  position: fixed;
  max-height: ${viewportHeight*0.8}px;
  max-width: ${adjustedFontSize*30}px;
  overflow: auto;

  background-color: #0000CC;
  font-size: 0.8em !important;
  color: white;

  border-style: solid;
  border-width: .1em;
  border-color: #FFCC00;

  padding:50px;
  min-width: 160px;
  box-shadow: 1em 1em 4em 0px rgba(64, 64, 255, .9);
  z-index: 3;
}

.settings   select{  
         float: right;  
         background-color: white; 
         color: black;
         font-size: 100%;
         broder-style: solid;
         border-width: 3px;
         padding:  0px;
}

.settings  div {
  color: white;
  padding: 3px 3px 3px 3px; 
  text-decoration: none;
  display: block;
  text-align: left;
  overflow:hidden;    /* This forces the floating selects to stay inside the <div>  */
}

.settings   button{
  background-color: #BBBBFF;
  border-style: solid;
  border-width: 4px;
  border-top-color:    #EEEEFF;
  border-left-color:   #EEEEFF;
  border-bottom-color: #6666AA;
  border-right-color:  #6666AA;
  margin-left: 5px;
}

.settings a{
  line-height: 180%;
}

.fontSize{
  display: inline-block;
}

.fsNotSelected {
  color: white !important;
  padding: 0px !important;
  background-color:  #0000CC !important;
  border: solid !important;
  border-width: 1px !important;
  border-color: #0000CC !important; /* same as settings background  */
  margin-left: 3px;
}

.fsNotSelected:hover{
  background-color:  red !important;
}

.fsSelected {
  color: white !important;
  background-color:  #0000CC !important;
  padding: 0px !important;
  border: solid !important;
  border-width: 2px !important;
  border-color: red !important;
  margin-left: 3px;
}

.tbIconOn {
  border: solid !important;
  border-width: 2px !important;
  border-color: white !important;
  padding: 2px;
}

.tbIconOff {
  border: none !important;
  padding: 4px !important;
}


/* _______________________ style for certain drop down menues  (canterbury 2026) ________________ */

.ddStyle a:link    {color: ${css("ddLinkColor")}}
.ddStyle a:visited {color: ${css("ddVisitedColor")}}
.ddStyle a:hover   {color: orange}
.ddStyle a:active  {color: red}
.ddStyle a {text-decoration: none}
.ddStyle {
  z-index: 10;
  font-size: ${Math.min(adjustedFontSize, nativeFont_EM_inPX)}px;
  line-height:1.5;
  color: ${css("ddColor")};
  background-color: ${css("ddBGColor")};
  padding:10px; 
  border-style: solid; 
  border-width:2px; 
  border-color:${css("ddColor")};
  position: absolute;

  padding-left: 2em;    /* Push the whole block to the right */
  text-indent: -2em;   /* Pull only the first line back to the left */
}




}

/* ____________________________ ***** style for ordinary CONTENT ***** _______________________ */
/* ____________________________ ***** ___________________________***** _______________________ */






/*  ________________________Style the content of main body of the page ________________________ */
.content {
   ${glass}
  color:    ${css("contentFontColor")};
  padding-top:    0px;
  overflow-x:hidden;
  box-sizing: border-box;
  padding-bottom: 80px;  /* to add to padding at the bottom of the page */
  z-index:1;
  border: none;  /* here for debugging */
  border-color: red;
  border-width: 10px;
  width: 100%;
  height: auto;
  overflow: hidden;
  opacity:0;
 /* word-wrap: break-word; */
}


.content a:{
  text-decoration-thickness: 0.1em;    /* applies to all links.  Is not overridden */
}

.content a:link    { color: ${css("L2A_color_link"   )}  }
.content a:visited { color: ${css("L2A_color_visited")}  }
.content a:hover   { color: ${css("L2A_color_hover"  )}  }
.content a:active  { color: ${css("L2A_color_active" )} ; background-color: ${css("L2A_BGcolor_active")} }


.linkG   a:link    { color: ${css("L2G_color_link"   )}  }
.linkG   a:visited { color: ${css("L2G_color_visited")}  }
.linkG   a:hover   { color: ${css("L2G_color_hover"  )}  }
.linkG   a:active  { color: ${css("L2G_color_active" )} ; background-color: ${css("L2G_BGcolor_active")} }

.linkP   a:link    { color: ${css("L2P_color_link"   )}  }
.linkP   a:visited { color: ${css("L2P_color_visited")}  }
.linkP   a:hover   { color: ${css("L2P_color_hover"  )}  }
.linkP   a:active  { color: ${css("L2P_color_active" )} ; background-color: ${css("L2P_BGcolor_active")} }

.linkT   a:link    { color: ${css("L2T_color_link"   )}  }
.linkT   a:visited { color: ${css("L2T_color_visited")}  }
.linkT   a:hover   { color: ${css("L2T_color_hover"  )}  }
.linkT   a:active  { color: ${css("L2T_color_active" )} ; background-color: ${css("L2T_BGcolor_active")} }


/*  ________________________Style the content of the sidebar ________________________ */
.sidebarClass {
  color:     ${css("contentFontColor")};
  font-size: ${Math.min(adjustedFontSize, 1.5*nativeFont_EM_inPX)}px;
}

.sideBarMenu{
  padding-left: 10px;   /* Pushes the entire block of text to the right */
  text-indent: -10px;   /* Pulls only the very first line back to the left */
  font-size: 80%; /* This applies to the SECOND line and beyond */
  line-height: 1.4;
  padding-bottom: 0px;
  line-height: 100%;
  width: 100%;
  background-color: #CCFFCC;
  color:red;
}

.sideBarMenu ::first-line{
  font-size: 125%; /* This makes the first line larger */
  line-height: 100%;
  padding-bottom: 0px;

}





/* _________________  style of button to request the floor plan ____________________  */
.fpButton{
  background-color: #EEEECC;
  border-style: solid;
  border-width: 4px;
  border-top-color:    #FFFFDD;
  border-left-color:   #FFFFDD;
  border-bottom-color: #AAAA88;
  border-right-color:  #AAAA88;
  border-radius: 10px;
}

.fpButton:active {
  color:red;
}

.floorPlan{
  background-color: ${css("bgColor")};
}


/* _____________________________________________ audio display ________________________ */
audio {
  height:15px;
  width:180px;
}



/* ________________ Photo displays used by the custom <photo> tag _____________________ */
div.photo {
 float: right; 
 width: 100px; 
 border-style: solid; 
 border-width: px; 
 border-color:   ${css("photoBorderColor")};
 margin-left: 2%;
}

img.photo {
 width: 100%;
 border-top: 0px;
 border-bottom: 2px solid #9999AA;
 border-left: 0;
 border-right: 0;
}

button.photo {
 border-style: solid; 
 border-width: 3px; 
 margin: 2px;
 border-top-color:    ${css("photoButtonShine")}; 
 border-left-color:   ${css("photoButtonShine")}; 
 border-bottom-color: ${css("photoButtonShade")};
 border-right-color:  ${css("photoButtonShade")};
 background-color:    ${css("photoButtonColor")};
 color:               ${css("contentLinkColor")};
 margin-right: 5px;
}

table.withBorder {
  border-collapse: collapse;
}

.withBorder  td{
  border: 1px solid;
  padding: 5px;
  border-collapse: collapse;
  margin: 0px;
}

.top-aligned-table th,
.top-aligned-table td {
  vertical-align: top;
}


`;                                                    // /////////////////////  END OF CSS TEMPLATE  ///////////////////


 return mainStyles + getCardBoxStyle();



}; // END OF FUNCTION getStyleSheet
// _________________________________________________________________________________________________________________________________________




// ////////////////////////////////////////////////////////////////////////////////
// ///////////  START FUNCTION TO GET STYLE OF INDEX CARD BOXES ///////////////////
// ////////////////////////////////////////////////////////////////////////////////


function getCardBoxStyle()
{

var sliderWidth;
var arrowWidth;
var cardBorderWidth;
var availableWidth;
var minimumCardAreaWidth;
var cardsPerLine;
var cardAreaWidth;
var cardWidthWithBorders;
var cardWidthWithArrows;
var minMargin;
var cssForTopicFrame;




/* vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv   OLD  vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv
sliderWidth = 30;  //slider may reduce width available on page
arrowWidth = 20;
cardBorderWidth = 2;
availableWidth = viewportWidth - sliderWidth;
cardWidth  = availableWidth - 2*arrowWidth - 2*cardBorderWidth - 10;   // -10 for safety
cardHeight = document.documentElement.clientHeight / 4;          // Want to see parts of at least three cards;
if ( cardWidth < cardHeight * 1.5 )
   {  cardHeight = cardWidth / 1.5; };
cardHeight = Math.max(cardHeight, 100);        // Allow at least 100 for card height, sacrificing display of three cards

cardHeight = Math.min(cardHeight, 200);

cardHeight = Math.round ( cardHeight/2 ) * 2;  // Insures height is an even integer
cardWidth = (cardHeight / 2 ) * 3;             // all cards have 3w x 2h aspect ratio.

cardWidthWithBorders = cardWidth + 2*cardBorderWidth;
cardWidthWithArrows  = cardWidthWithBorders + 2*arrowWidth;


minMargin = arrowWidth;
cardsPerLine = Math.floor( (availableWidth - 2*minMargin) / (cardWidthWithArrows + minMargin )); 
cssForTopicFrame = 'margin: 0 auto;'
if (cardsPerLine > 1) 
{
   minMargin = Math.floor( (availableWidth - cardWidthWithArrows*cardsPerLine) / (cardsPerLine+2) );
   cssForTopicFrame = `float: left; margin-left: ${minMargin}px; margin-right: 0;` ;
}
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^  OLD  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ */




sliderWidth = 30;  //slider may reduce width available on page
arrowWidth = 20;
cardBorderWidth = 2;
availableWidth = viewportWidth - sliderWidth;
minimumCardAreaWidth = 300;
cardsPerLine = Math.min(Math.floor(availableWidth/minimumCardAreaWidth),4);
cardAreaWidth = availableWidth/cardsPerLine;

cardWidth  = cardAreaWidth - 2*arrowWidth - 2*cardBorderWidth - 10;   // -10 for safety
cardHeight = cardWidth/1.5;

cardHeight = Math.round ( cardHeight/2 ) * 2;  // Insures height is an even integer
cardWidth = (cardHeight / 2 ) * 3;             // all cards have 3w x 2h aspect ratio.

cardWidthWithBorders = cardWidth + 2*cardBorderWidth;
cardWidthWithArrows  = cardWidthWithBorders + 2*arrowWidth;


minMargin = arrowWidth;
// var cardsPerLine = Math.floor( (availableWidth - 2*minMargin) / (cardWidthWithArrows + minMargin )); 
cssForTopicFrame = 'margin: 0 auto;'
if (cardsPerLine > 1) 
{
   minMargin = Math.floor( (availableWidth - cardWidthWithArrows*cardsPerLine) / (cardsPerLine+2) );
   cssForTopicFrame = `float: left; margin-left: ${minMargin}px; margin-right: 0;` ;
}
               




                                 // ==============================================================
                                 //       START OF TEMPLATE FOR STYLE OF INDEX CARD BOXES          
                                 // ==============================================================
return ` 
      .cardCollection {
          color: ${css("contentFontColor")};
      }

      .selectedTopic{
            background-color: ${css("selectedTopicBGC")};
      }

      .topicFrame {
            ${cssForTopicFrame}
            margin-bottom: ${cardHeight/5}px; /* the 5 is arbitrary */
            width: ${cardWidthWithArrows}px;  
            border-style: none;  
            font-size: ${cardHeight/10}px;
      }

      .topicCenterFrame{
              position: relative;
              left: ${arrowWidth}px;  
              top: 0px;
              margin: 0;
              padding: 0;
              border-style: none;
              width: ${cardWidthWithBorders}px;        /*  the 4 is twice the border width of the viewFrame */

      }



      .subtopicFrame {
            display: inline-block;
            vertical-align: bottom;
            margin-left: ${minMargin}px;
            margin-bottom: ${cardHeight/5}px; /* the 5 is arbitrary */
            width: ${cardWidthWithBorders}px;  
            border-style: none;
            border-width: 2px; 
            border-color: blue;
            font-size: ${cardHeight/10}px;
      }

       
        
      .viewFrame{
              overflow-x: hidden; 
              position: relative;
              left:0px;  
              top: 0px;
              width:  ${cardWidthWithBorders}px; 
              height: ${cardHeight + 2*cardBorderWidth}px;
              border-style: solid;  
              border-width: ${cardBorderWidth}px; 
              border-color: ${css("cardFrameColor")};
              background: #FFEECC;                    /* color between cards as they slide left and right */
              padding: 0px;
              margin: 0px;
      }

      .slider{
                  position: relative; 
                  left: 0px; 
                  padding: 0px;
                  border-style: none;
                  margin: 0px;
      }


      .subtopicCard{
                overflow-y: hidden; 
                position: absolute; 
                left: 0px; 
                top:  0px; 
                background-color: #999999;  /* color used for missing cards  */
                width:  ${cardWidth}px; 
                height: ${cardHeight}px; 
                  padding: 0px;
                  border-style: none;
                  margin: 0px;
      }


      .clickCatcher{
                  position: absolute;
                  left:   0px; 
                  top:    0px; 
                  width:  ${cardWidth}px; 
                  height: ${cardHeight}px; 
                  z-index:2;
                  padding: 0px;
                  border-style: none;
                  margin: 0px;
                  cursor: pointer;
       }

       .leftArrow{
              position: absolute;
              top: ${cardHeight/2}px;
              left: 0px; 
              margin: 0;
              padding: 0;
              width: ${arrowWidth};   
              cursor: pointer;      
       }

       .leftArrow img{
              cursor: pointer;      
       }

${touchScreen ? "" :   `.leftArrow img:hover{ background-color: ${css("selectedTopicBGC")};   }`
}

       .rightArrow{
              position: absolute;
              top: ${cardHeight/2}px;
              left: ${arrowWidth + cardWidth + 4}px; 
              margin: 0;
              padding: 0;
              width: ${arrowWidth};   
              cursor: pointer;
       }

       .rightArrow img{
              cursor: pointer;      
       }

${touchScreen ? "" :
                         `.rightArrow img:hover{ 
                               background-color: ${css("selectedTopicBGC")}; 
                          }`
}

       .dots {
           margin: 0 auto; 
           background-color: ${css("dotsBackground")}; 
       }

${touchScreen ? "" :
                         `.dots img:hover { 
                             background-color:  ${css("selectedTopicBGC")};  
                             cursor: pointer;  
                          }`
}


`;   //                            ////////////  END TEMPLATE FOR STYLE OF INDEX CARD BOXES ///////////////////
};   //  END OF FUNCTION




// ___________________________________________________________________________________________________________________________
//
//                              CODE BELOW IS TO EXECUTE AS SOON AS THIS FILE IS LOADED
//____________________________________________________________________________________________________________________________


                       

                     initialize();   //      <============  pull the trigger!





// that's all, folks



