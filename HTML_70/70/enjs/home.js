// __________________ Style sheet for home-page features ___________________________
   
appendStyleSheet("sHome",
      
      `.navLink {
         float:left;
         padding-right: 1em;
         padding-left: 1em;
         font-size: var(--nFontSize, 100%);
         text-align: center;
         color: #000000;
         background-color:#EEEEEE; 
         border-right: 1px solid #CCCCCC;
         border-left: 1px solid #CCCCCC;
       }

       .navLink a:link{
         color: #000000;
         text-decoration: underline;
       }


       .navLink a:visited{
         color: #000000;
         text-decoration: underline;
       }

       .button {
         background-color: #6666FF;
         border-style: solid;
         border-top-color: blue;
         border-left-color: blue;
         border-bottom-color: #9999FF;
         border-right-color: #9999FF;
         border-width: 0.25em;
         border-radius: 1.4em;
         color: white;
         padding: 1.0em;
         text-align: center;
         text-decoration: none;
         display: inline-block;
         font-size: 1.2em;
         margin: 1em 0.2em;
         cursor: pointer;
       }

       #imageContainer {
           position: relative;
           width: 100%;
           border-style: none;
       }

       #imageContainer img {
         position: absolute;
         width: 100%;
         height: 100%;
         top: 0;
         left: 0;
         object-fit: cover;
         transform-origin: center center;
         transition: all 0ms linear;
       }`
);



// _____________ Create the home-page <body> layout, overriding what guide.js normally does  _______

document.body.outerHTML = `

<body style="color: blue; font-family: serif; margin:0">
      <div style="margin: 10px">
        <div id="content" style="position: relative; margin: 0 auto; z-index:0;">
              
            <div id="imageContainer">                                                                              <!-- Top Image -->
               <img id="imgA" src="../${VERSION}/photos/top_SEView.jpg"  style="margin:0; padding:0; width:100%">
               <img id="imgB" src="../${VERSION}/photos/top_SEView.jpg"  style="margin:0; padding:0; width:100%">
               <div  style="position:absolute; top:2em; left:5em; color:white; -webkit-text-stroke: 2px #666666; paint-order: stroke fill;">
                 <br><br><br>
                 Welcome to<br><span style="font-size:200%">Chartres Cathedral</span><br>&nbsp;&nbsp;&nbsp;&nbsp;   <!-- Welcome -->
                 <span id="tagLine">France's first UNESCO site</span>                                               <!-- tag lines -->
               </div>
            </div>

           <div style="display:grid; plce-items:ceenter">
             <div id="navLine"  style="margin:0 auto; font-family: Arial, sans-serif;"></div>                      <!-- navigation line -->
           </div>
           <clear-></clear-><br>

           <div style="display: flex; justify-content: center; align-items: center;">                              <!-- Buttons -->
             <button class="button" onclick="jumpTo(${subtopicNumberFromHref('quickImportance')})">Quick Overview</button>
             <button class="button" onclick="jumpTo('search',    true)">Search     </button>
             <button class="button" onclick="jumpTo('donate',    true)">Donate     </button>
           </div>

           <div id="splashBoxes" style="clear:both"></div>                                                         <!-- splash boxes -->

           <p>Explore this crown jewel of Medieval art for yourself.</p>
           <br>
         
           <div id="cardCollection" class="cardCollection">                                                        <!-- cards area-->
           </div>
           <div id="footerAnchor" style="width: 100%;  float:left;">&nbsp;
           </div>

        </div>
      </div>
</body>
`;

// _______________   Redraw nav bar and footer _________________

document.body.prepend( navBar() );  // redraww the navBar we just overwrote
setTimeout(adjustNavBar, 100);
footer();



// _____________  Code related to top image and its overlay texts ______________

  var tagLines = ["France's first UNESCO World Heritage site",
                  "A premiere pilgrimage destination",
                  "Renowned for medieval stained glass",
                  "A crown jewel of Gothic architecture",
                  "An active place of worship",
                  "Open freely for all"];

  var topImages = ["top_SEView",
                   "top_field2",
                   "top_capitalDetail1",
                   "top_labyrinth",
                   "top_piatAndApse",
                   "top_lifeOfChrist_1",
                   "top_night",
                   "top_northPortalsCenterCloseup",
                   "top_lifeOfChrist_9",
                   "top_notreDameDuPilier",
                   "top_paulTrouilloud",
                   "top_roses",
                   "top_w0fishing"];

  for(let i=0; i<topImages.length; i++){topImages[i] = `../${VERSION}/photos/` + topImages[i] + ".jpg"};

  var viewportWidth  =  window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
  var topImageHeight = viewportWidth/2;
  var fontSize = Math.max(viewportWidth/40/2, parseInt(window.document.getElementById("content").style.fontSize));
  var tagLine = document.getElementById("tagLine");
  var tagLineIndex = 0;
  var imageIndex = 0;
  var navLine =  document.getElementById("navLine");
  var splashBoxes = document.getElementById("splashBoxes");
  var currentTopImage = "A";

  document.getElementById("imgA").style.height= "" + topImageHeight + "px";
  document.getElementById("imgB").style.height= "" + topImageHeight + "px";
  document.getElementById("imageContainer").style.height= "" + topImageHeight + "px";


function setFontSize()
{
  fontSize = viewportWidth/40/2;
  fontSize = Math.max(fontSize, parseInt(window.getComputedStyle(window.document.getElementById('content')).fontSize));
  fontSize="" + fontSize + "px";
  window.document.getElementById("content").style.fontSize=fontSize;

  document.documentElement.style.setProperty('--nFontSize', ""+viewportWidth/55+"px");

}




//                                                     =========================
//                                                      TOP IMAGE TRANSITIONS
//                                                     =========================

function changeImage(src, transitionType, transTime) 
{


  var imgA = document.getElementById("imgA");
  var imgB = document.getElementById("imgB");

  var oldImageElement = currentTopImage === "A" ? imgA : imgB;
  var nextImageElement = currentTopImage === "A" ? imgB : imgA;
  currentTopImage = currentTopImage === "A" ? "B" : "A";

  nextImageElement.src = src;

  // Reset styles
  nextImageElement.style.transition = "none";
   oldImageElement.style.transition = "none";

  nextImageElement.style.opacity = 1;
   oldImageElement.style.opacity = 1;

  nextImageElement.style.transform = "translateX(0) scale(1)";
   oldImageElement.style.transform = "translateX(0) scale(1)";

  if (transitionType === "instant" || transTime === 0) {
    oldImageElement.style.opacity = 0;
    nextImageElement.style.opacity = 1;
    return;
  }

  
  nextImageElement.offsetHeight;  // Force reflow

  // Apply transition timing
  nextImageElement.style.transition = `all ${transTime}ms ease-in-out`;
  oldImageElement.style.transition = `all ${transTime}ms ease-in-out`;

  if (transitionType === "fade") {

    transitionsOff()
    nextImageElement.style.opacity = 0;
    oldImageElement.style.opacity = 1;

    nextImageElement.offsetHeight;
    oldImageElement.offsetHeight;

    transitionsOn()

    nextImageElement.style.opacity = 1;
    oldImageElement.style.opacity = 0;
  }

  else if (transitionType === "slide-left") {
    transitionsOff();
    nextImageElement.style.transform = "translateX(100%)";
     oldImageElement.style.transform = "translateX(0)";

    nextImageElement.offsetHeight;

    transitionsOn();
    nextImageElement.style.transform = "translateX(0)";
    oldImageElement.style.transform = "translateX(-100%)";
  }

  else if (transitionType === "slide-right") {
    transitionsOff();
    nextImageElement.style.transform = "translateX(-100%)";
     oldImageElement.style.transform = "translateX(0)";

    nextImageElement.offsetHeight;

    transitionsOn();
    nextImageElement.style.transform = "translateX(0)";
     oldImageElement.style.transform = "translateX(100%)";
  }

  else if (transitionType === "zoom") {
    transitionsOff();
    nextImageElement.style.transform = "scale(1.5)";
    nextImageElement.style.opacity = 0;

    nextImageElement.offsetHeight;

    transitionsOn();
    nextImageElement.style.transform = "scale(1)";
    nextImageElement.style.opacity = 1;
    oldImageElement.style.transform = "scale(0.1)";
    oldImageElement.style.opacity = 0;
  }

  function transitionsOff()
  {    
    nextImageElement.style.transition = "none";
     oldImageElement.style.transition = "none";
  }
  function transitionsOn()
  {
    nextImageElement.style.transition = `all ${transTime}ms ease-in-out`;
     oldImageElement.style.transition = `all ${transTime}ms ease-in-out`;
  }
}


// =========================
// SLIDESHOW WITH PRELOADING
// =========================


function slideShow(sourceArray, displayTime) 
{
  var slideIndex = 0;
  var preloadedImages = {};
  var TRANSITION_TIME = 1500;
  var TOP_IMG_DISPLAT_TIME = 6000;

  var transitions = ["fade", "slide-left", "slide-right", "zoom"];
  var transitionType = "instant";

  // Load first image
  var firstImg = new Image();
  firstImg.src = sourceArray[0];
  if (firstImg.complete){nextSlide()}else{firstImg.onload = nextSlide();};
  preloadSSImages(sourceArray);

  function nextSlide() 
  {
    var src = sourceArray[slideIndex];

    changeImage(src, transitionType, TRANSITION_TIME);

    setTimeout(nextSlide, TOP_IMG_DISPLAT_TIME);

    slideIndex = (slideIndex + 1) % sourceArray.length;
    transitionType = transitions[slideIndex % transitions.length];
  }

  function preloadSSImages(arr) {
    for (let i = 1; i < arr.length; i++) {
      var src = arr[i];
      if (!preloadedImages[src]) {
        var img = new Image();
        img.src = src;
        preloadedImages[src] = img;
      }
    }
  }
}




setTimeout(slideShow, 100, topImages, 10000);





//  ^^^^^^^^^^^^^^^^^^^^^^  end code for top image ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^





function setNavLine()
{
  var wide =
       `<div class="navLink"><br>${navRef("Overview",      "Overview")}</div>
       <div class="navLink"><br>${navRef("History",       "History")}</div>
       <div class="navLink">${navRef("Medieval<br>Christianity", "Medieval Christianity")}</div>
       <div class="navLink"><span style="background-color:#CCCCCC">--Top Attractions--</span><br>
                            ${navRef("Historic",          "Top Historic Attractions")} &nbsp;&nbsp;
                            ${navRef("Modern",            "Top Modern Attractions")}</div>
       <div class="navLink">${navRef("Guide<br>Exterior", "Tour Guide for Exterior")}</div>
       <div class="navLink">${navRef("Guide<br>Interior", "Tour Guide for Interior")}</div>
       <div class="navLink"><br>${navRef("Resources",     "Resources")}</div>
       <div class="navLink"><br>${navRef("Us",            "About us")}</div>`
   navLine.innerHTML = (viewportWidth < 600) ? "" : wide;
}


function navRef(text, topicName)
{
  return `<a href="javascript:void(0)" onmouseover= "onTouchOrMouseoverSubtopicLink(event, this, '${topicName}')"
                                       ontouchstart="onTouchOrMouseoverSubtopicLink(event, this, '${topicName}')">${text}</a>`;
}



function setSplashBoxes()
{
  var s3 = ` <p>Chartres Cathedral became a premiere pilgrimage site for devotees of the Virgin Mary in the Middle Ages,
              thanks in part to the relic known as the Sancta Camisa, a garment reputedly worn by Mary at the birth of Jesus,
              presented by Charles the Bold to the cathedral canons. Pieces of the Sancta Camisa are held within the church today.</p>`;

  var s2 = `   <p>Chartres Cathedral is especially renowned for its stained-glass windows with their famous translucent blues
               and vibrant reds, many of them over 800 years old. It is one of the largest and most complete ensembles of 
               medieval stained glass in Europe, having survived centuries of upheaval, including fires, 
               the French Revolution and two world wars.</p>`;

  var s1 = ` <p>In 1979 Chartres became the first of France's monuments to be named a UNESCO World Heritage site, 
               having been recognized as a French National Monument since 1862. 
               It continues to function as a place of worship for Roman Catholics.</p>`;

  var wide = `<div>
                <div id="s1" style="float:left; width:30%; background-color:#FFCCCC; padding:5px">${s1}</div>
                <div         style="float:left; width:5%; ">&nbsp;</div>
                <div id="s2" style="float:left; width:30%; background-color:#FFFFCC; padding:5px">${s2}</div>
                <div         style="float:left; width:5%; ">&nbsp;</div>
                <div id="s3" style="float:right; width:30%; background-color:#CCCCFF; padding:5px">${s3}</div>
                <div style="clear:both"></div>
              </div>`;
  var narrow =
             `<div>
                <div style="background-color:#FFCCCC; padding:5px">${s1}</div><br>
                <div style="background-color:#FFFFCC; padding:5px">${s2}</div><br>
                <div style="background-color:#CCCCFF; padding:5px">${s3}</div>
              </div>`;
  
   splashBoxes.innerHTML = (viewportWidth < 600) ? narrow : wide;
   if (viewportWidth >= 600){setTimeout(evenHeights, 1)};
}


function evenHeights()
{
  var max=0;
  var i;
  for( i = 1; i<=3; i++){ max = Math.max(max, document.getElementById("s"+i).offsetHeight)}
  for( i = 1; i<=3; i++){ document.getElementById("s"+i).style.height = "" + max + "px"};
}


  
  function changeTagLine()
  {
    tagLineIndex++;
    if (tagLineIndex >= tagLines.length){tagLineIndex=0}
    tagLine.textContent = tagLines[tagLineIndex];
    setTimeout(changeTagLine, 3000);
  }



 function doWidthSensitive() {setNavLine(); setSplashBoxes(); setFontSize()}


// document.addEventListener("guideJSFinished", doWidthSensitive);
 doWidthSensitive();

 setTimeout(changeTagLine, 3000);



// __________________________________________________________________________________________________________
//
//        ***    Below this line is code for the card stacks    ***
// __________________________________________________________________________________________________________




  // vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv
  // vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv  MOUSE FUNCTIONS FOR TOPIC-BOX SLIDER  vvvvvvvvvvv

  var swipeStartX = "notSet";           // reset as swipe progresses
  var swipeStartXinitial = "notSet";    // constant from start of swipe
  var swipeStarted = false;
  var initialPageIndex;
  var timeStamps = [];

  function swipeStart( e )
  {
    var slider;
    var cardNumber;
    e.stopImmediatePropagation();
    slider = getSliderFromEvent( e );
    cardNumber = Math.round( (0 - extractNumber(slider.style.left)) / cardDelta );  ///////////////////////
    initialPageIndex = slider.children.item(cardNumber).dataset.index; 
    swipeStartX = xPosition( e );
    swipeStartXinitial = swipeStartX;
    timeStamps=[];
    stamp(  swipeStartX );
    swipeStarted = true;   
  }


  function mouseSwipeMove( e )  // swpe with mouse requires mouse button to be down
  {
    e.stopImmediatePropagation();
    if ( ! swipeStarted ) {return};
    if ( ! isMouseDown( e ) ) { return swipeEnd( e ) };
    slide( e );
  }


  function touchSwipeMove( e )  //  swipe with touch does not require a mouse button down
  {
    e.stopImmediatePropagation();
    if ( ! swipeStarted ) {return};
    if ( Math.abs( xPosition( e ) -swipeStartXinitial) > cardWidth ) 
    {
      // moved too far.  treat as mouse up
      swipeEnd( e );
    }
    else
    {
      slide( e );
    }
  }


  function swipeEnd( e )  // called for both mouseup and mouseout
  {
    var cardNumber;
    var newLeft;
    var Xfinal;
    var slider;
    var swish;
    var topicIndex = getNumberForTagID( e );

    e.stopImmediatePropagation();
    if( ! swipeStarted ){ return };

    slider = getSliderFromEvent( e );
    Xfinal = xPosition( e );

    swish = fastSwish ( Xfinal );
    if ( swish != 0 )
    {  // then the user ended the swipe with a fast swish.  
       // Interpret the fast swish as a movement of a wholee card width left or right
       Xfinal =  swipeStartXinitial + ( cardWidth * swish );
    }
    timeStamps=[];

    slidePosition ( Xfinal, slider )
    swipeStartX = "notSet";
    swipeStartXinitial = "notSet";
    swipeStarted = false;

    cardNumber = Math.round( (0 - extractNumber(slider.style.left)) / cardDelta );
    switchToCard ( topicIndex, cardNumber );
  }



  function dotClick ( topicIndex, cardNumber )
  {
    var slider = getSliderFromTopicIndex( topicIndex );
    var oldCardNumber = Math.round( (0 - extractNumber(slider.style.left)) / cardDelta );
    initialPageIndex = slider.children.item(oldCardNumber).dataset.index; 
    switchToCard ( topicIndex, cardNumber );
  }



  function switchToCard ( topicIndex, cardNumber )
  {
    var newLeft; 
    var newPageIndex;
    var slider = getSliderFromTopicIndex( topicIndex );
    var subtopicTextDiv = sTopicTextDivFromTopicIndex( topicIndex );
    newLeft = "-" + (cardNumber * cardDelta) + "px";
    slider.style.left = newLeft;
    newPageIndex = slider.children.item(cardNumber).dataset.index;
    if (newPageIndex != initialPageIndex )
    {
      subtopicTextDiv.innerHTML =allSubtopics[newPageIndex].text[language]; 
      document.getElementById( "dotImg" + newPageIndex     ).src=`../${VERSION}/icons/dotLarge.png`; 
      document.getElementById( "dotImg" + initialPageIndex ).src=`../${VERSION}/icons/dotSmall.png`;
      initialCardNumber = cardNumber;
    }
    subtopicTextDiv.className = newPageIndex==currentSubtopic ? "selectedTopic"  : "";  // highlight if selected
    window.getSelection().removeAllRanges();  // fixes accidential selections (as in selection of text) during a swipe.
  }


function arrow( delta, topicIndex) 
{
    var slider = getSliderFromTopicIndex( topicIndex );
    var oldCardNumber = Math.round( (0 - extractNumber(slider.style.left)) / cardDelta );
    var maxCardNumber = slider.children.length - 1;
    initialPageIndex = slider.children.item(oldCardNumber).dataset.index; 
    var newCardNumber = oldCardNumber + delta;
    if ( newCardNumber < 0 || newCardNumber > maxCardNumber ) { return };

    switchToCard ( topicIndex, newCardNumber );
}




  function slide( e )
  {
    e.stopImmediatePropagation();
    if ( ! swipeStarted ) { return };
    var slider = getSliderFromEvent( e );
    slidePosition ( xPosition( e ), slider );
  }



  function slidePosition ( newStartX, slider ) 
  {
    stamp( newStartX );
    newLeft = Math.min( 0, extractNumber(slider.style.left) + newStartX - swipeStartX );
    newLeft = Math.max( newLeft,  cardWidth - slider.dataset.sliderwidth  );
    newLeft = "" + newLeft + "px";
    slider.style.left = newLeft;
    swipeStartX = newStartX;
  }


  function getSliderFromEvent( e ) {return getSliderFromTopicIndex( getNumberForTagID( e ) )  }

  function getSliderFromTopicIndex( TI ) {return document.getElementById( "slider" + TI )  } 

  function sTopicTextDivFromEvent( e ) {return sTopicTextDivFromTopicIndex( getNumberForTagID( e ) ) }

  function sTopicTextDivFromTopicIndex( TI ) {return document.getElementById( "subTopicText" + TI )  }



  function getNumberForTagID( e )
  {                             // e is an event caught by a clickCatcher
                                // clickCatchers are <div>s placed over a slider.
                                // there is a unique clickCatcher for each topic
                                // Every slider has its own clickCatcher.
                                // This function returns the numeric suffix of the clickCatcher's tag
                                // clickCatcher tags are "clickCatcher" followed by a number
    if ( typeof e === 'number' ){ return e } // Tag Id already computed
    var id = e.target.id;  
        id = id.substring( 12 );  // "clickCatcher" has 12 characters
    return id;
  }



  function swipeEndUp( e )
  { 
    if ( ! swipeStarted ){ return };;
    if ( swipeStartX == swipeStartXinitial )
    { 
      // mouse has not moved, so no swipe started.  
      // Treat as a mouse click.  Jump to new page.
      sliderClick( e );
    }
    else
    {
      // swipe has started.  End the swipe by repositioning the slider.
      swipeEnd( e );
    }
  }

  function swipeEndOut( e )
  {
    swipeEnd( e );
  }

  function sliderClick( e )
  {
    var cardNumber;
    var newPageIndex;
    var slider = getSliderFromEvent( e );
    e.stopImmediatePropagation();
    cardNumber = Math.round( (0 - extractNumber(slider.style.left)) / cardDelta );
    newPageIndex = slider.children.item(cardNumber).dataset.index;
   jumpTo( newPageIndex );
  }


  function extractNumber( n )
  {
    var m = extractNumberHelper( n );
    return m;
  }


  function extractNumberHelper( n )
  {

    if (typeof n === 'number' ) 
    {
      if( Number.isNaN( n ) ){ console.log("extractNumber got NaN") }
      return n;
    };
    if (typeof n === 'string' ) 
    {
      var m = Number( n );
      if (typeof m === 'number' && !Number.isNaN( m )) { return m };
      return extractNumber( n.substring( 0, n.length-1 ));
    }
    return 0;   
  }

  function isMouseDown( e )   // just works for mouse events
  {
    var flags = e.buttons !== undefined ? e.buttons : e.which;
    return (flags & 1) === 1;
  }



  function xPosition( e )
  {
    var objectWithCoordinates;  
    if(e.type == 'touchstart' || e.type == 'touchmove' || e.type == 'touchend' || e.type == 'touchcancel')
    {
        var evt = (typeof e.originalEvent === 'undefined') ? e : e.originalEvent;
        objectWithCoordinates = evt.touches[0] || evt.changedTouches[0];
    } 
    else 
    {
      if (e.type == 'mousedown' || e.type == 'mouseup'  || e.type == 'mousemove' || e.type == 'mouseover'|| 
          e.type=='mouseout'    || e.type=='mouseenter' || e.type=='mouseleave') 
      {
        objectWithCoordinates = e;
      }
      else
      {
        log("FAILED to find position in xPosition");
        return NaN;
      }
    }
    return extractNumber( objectWithCoordinates.pageX );
  }


function stamp( xPosition )
{
   t = Date.now();
   timeStamps.unshift({time:t, position: xPosition});
   while ( t - timeStamps[timeStamps.length-1].time > 300 ){ timeStamps.pop() };
}

function fastSwish( xPosition )  // a fast swish is a rapid motion at the end of a swwipe, even if over a short distance
{                                // 300 milliseconds to 1/4 card width is fast enough
  now = Date.now();
  var meaningfulDisplacement = cardWidth/4;
  for (let i=0; i<timeStamps.length; i++)
  {
     if ( now - timeStamps.time > 300 )    { return  0 };  //    no swish.  Not enough position change in sufficient time.

     if ( xPosition - timeStamps[i].position > meaningfulDisplacement ) { return  1 };  // swish right
     if ( timeStamps[i].position - xPosition > meaningfulDisplacement ) { return -1 };  // swish left
  }
}

function highlightSelectedSubtopic()  // <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<   ???
{
  if (currentSubtopic==0){return};
  var t = allSubtopics[currentSubtopic].topic;
  var cardNumber = indexOfXinArray( allSubtopics[currentSubtopic], t.subtopics );
  initialPageIndex = t.subtopics[0].index;
  switchToCard ( t.index, cardNumber )
}

function indexOfXinArray( x, array )
{
    for (let i = 0; i < array.length; i++) {if (array[i] === x) { return i; }};
    return -1;
}



  // ^^^^^^^^^^^^^^^^^^^^^^^^^^^^    END TOPIC-BOX MOUSE FUNCTIONS  ^^^^^^^^^^^^^^^^^^^^^^
  // ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

  // __________________________________________________________________________________________________________________________________________________



  // vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv
  // vvvvvvvvvvvvvvvvvvvvvvvvvvv START TOPIC-BOX RENDERING FUNCTIONS vvvvvvvvvvvvvvvvvvvvv
  // vvvvvvvvvvvvvvvvvvvvvvvvvvv         (RENDER THE OUTLINE)        vvvvvvvvvvvvvvvvvvvvv
  // vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv

var cardSeparation;                 // WARNING: do not set anything in the var declaration section that uses values from guide.js, whiich many not have loaded and initialized.
var cardDelta;
var consolidateUrTopics = false;

var TOPIC;
var SUBTOPIC;
var CARDS;
var CARDCOUNT;
var IDNUMBER;
var LEFTARROW;
var RIGHTARROW;
var SELECTED;

function getTopicBoxesAsCardStaks()
{
   cardSeparation = cardWidth/15;
   cardDelta = cardWidth + cardSeparation;

  var str = "";
  var t;
  var len = topics.length;
  i = 0;
  while ( i < len )
   {      
     t = topics[i];
     switch ( t.level )
     {
       case "normal":
          topicBoxStart(t);
          getSubTopics(t);
          str = str + topicBoxEnd();
          i++;
          break;
       case "ur":
          if ( consolidateUrTopics )
          {
             topicBoxStart(t);
             i++;
             while ( i < len && topics[i].level=="sub")
             {
               getSubTopics(topics[i]);
               i++;
             }
             str = str + topicBoxEnd();
          }
          else
          {
             i++;
             while ( i < len && topics[i].level=="sub")
             {
               t = topics[i];               
               topicBoxStart(t);
               getSubTopics(t);
               str = str + topicBoxEnd();
               i++;
             }
          }
          break;      
       default:
          error("Error in getTopBoxes on page home1.html");
     }
   }
  return str;
};


function topicBoxStart( t )
{
  TOPIC = t.text[language];
  if ( ( t.level=="sub" ) && !consolidateUrTopics ) { TOPIC = t.longtext[language] };
  SELECTED = (t == allSubtopics[currentSubtopic].topic) ? "selectedTopic" : '';
  IDNUMBER=t.index;
  SUBTOPIC = "";
  CARDS = "";
  CARDCOUNT = 0;
  DOTS = "";
  LEFTARROW  = `<div class="leftArrow"  onclick="javascript:arrow(-1, ${t.index})" ><img src="../${VERSION}/icons/cardLeft.png"   width="20px"></div>`;
  RIGHTARROW = `<div class="rightArrow" onclick="javascript:arrow( 1, ${t.index})" ><img src="../${VERSION}/icons/cardRight.png"  width="20px"></div>`;
}


function topicBoxEnd()
{
  var SLIDERWIDTH = CARDCOUNT*cardDelta-cardSeparation;
  var x = 
    `



    <div class="topicFrame"><div class="tight" style="position: relative; left: 0px; top:0px">
        ${LEFTARROW}
        <div class="topicCenterFrame" id="topicCenter${IDNUMBER}">
          <div id="topicTitle${IDNUMBER}" class="tight ${SELECTED}"><b>${TOPIC}</b></div **topicTtitle> 
          <div class="viewFrame">
              <div id="slider${IDNUMBER}" class="slider" width="${SLIDERWIDTH}px" data-sliderwidth="${SLIDERWIDTH}">
                 ${CARDS}
              </div **slider>'
              <div id="clickCatcher${IDNUMBER}" class="clickCatcher"
                  onmousedown = "swipeStart(event)" 
                  onmousemove = "mouseSwipeMove(event)" 
                  onmouseup   = "swipeEndUp(event)" 
                  onmouseout  = "swipeEndOut(event)"   // do no use an onclick.  handle with mouseup.
                  ontouchstart = "swipeStart(event)" 
                  ontouchmove  = "touchSwipeMove(event)" 
                  ontouchend   = "swipeEndUp(event)" 
                  ontouchcancel= "swipeEndUp(event)"  >
              </div **clickCatcher>
          </div **viewFrame >
          <div id="subTopicText${IDNUMBER}"  style="font-size: 80%">${SUBTOPIC}</div>
          <div class="dots">${DOTS}</div>
        </div **topicCenterFrame>
        ${RIGHTARROW}
     </div>
    </div **topicFrame> 
    ` ;

   return x;
}




function getSubTopics(t)
{
  var st;
  var js;
  var cardContent;
  var dotImgSrc;
  var len = t.subtopics.length;
  for (let i = 0; i < len; i++) 
                 {
                   st = t.subtopics[ i ];
                   if ( SUBTOPIC=="" ) { SUBTOPIC = st.text[language] };
                   cardContent = getCardContent( st );
                   CARDS = CARDS +  `
                                     <div class="subtopicCard" style="left: ${CARDCOUNT*cardDelta}px" data-index=${st.index}>${cardContent}</div>`;
                   dotImgSrc = `../${VERSION}/icons/dotSmall.png`; 
                   if (CARDCOUNT==0) {dotImgSrc = `../${VERSION}/icons/dotLarge.png` };
                   DOTS = DOTS +  `<img class="aDot" src="${dotImgSrc}"  width="10px"  id="dotImg${st.index}" 
                                        onclick="javascript:dotClick( ${t.index}, ${CARDCOUNT})"  >`;
                   CARDCOUNT++;
                 }
};





function getCardContent( st )        // st is a subtopic object
{
  var str = st.cardPhoto;
  if ( str == "") { // no photo file specified, so return text of suptopic title in a div with padding
                    return `<div class='tight' style='padding: ${cardHeight/10}px;'>Photo needed for <u>${st.text[language]}</u></div>`}; 
 
  if ( str.search(/\./) < 0 )  { str = str + ".jpg" };  // if there is a "." in the string, assume file-type specified and don't add jpg
  return `<img class='tight' src='../${VERSION}/photos/cards/` + str + "' height='" + cardHeight + "px'>";
}





function createPage()
{
   var c;
   var d;
   var footerDiv;
   var anchorDiv;
   if (guideJSFinished && guideJSFinished )
   {
      d=document.getElementById( "cardCollection" );
      c = useCardStacks ? getTopicBoxesAsCardStaks() : getTopicBoxesAsSingleCards() ;
      d.innerHTML = c  ;

      highlightSelectedSubtopic();

      anchorDiv = window.document.getElementById("footerAnchor");
      footerDiv = window.document.getElementById("footer")

    }
    else
    {
       setTimeout( createPage, 100 );  // wait and try again
    }
}

  // ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  // ^^^^^^^^^^^^^^^^^^^^^^^^^^ END TOPIC-BOX RENDERING FUNCTIONS ^^^^^^^^^^^^^^^^^^^^^^





  // vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv
  // Simplified cards.  No stacks.  Just one card per topic.  Each topic has its own page 
 

function getTopicBoxesAsSingleCards()
{
   cardSeparation = cardWidth/15;
   cardDelta = cardWidth + cardSeparation;

  var str = "";
  var t;
  var len = topics.length;
  i = 0;
  while ( i < len )
   {      
     t = topics[i];
     switch ( t.level )
     {
       case "normal":
          str = str + topicCard(i);
          i++;
          break;
       case "ur":          
             i++;
             while ( i < len && topics[i].level=="sub")
             {
              str = str + topicCard(i);
              i++;
             }
          break;      
       default:
          error("Error in getTopicBoxesAsSingleCards on home page");
     }
   }
  return str;
};

function topicCard(i)
{
  var str;
  var t = topics[i];
  TOPIC = t.text[language];
  SELECTED = (t == allSubtopics[currentSubtopic].topic) ? "selectedTopic" : '';
  if ( ( t.level=="sub" ) && !consolidateUrTopics ) { TOPIC = t.longtext[language] };

  str = `
   <div class="topicFrame" onclick="showTopic(${i})">
        <div class="topicCenterFrame">
          <div class="tight ${SELECTED}">
               <b>${TOPIC}</b>
          </div **topicTtitle> 
          <div class="viewFrame" style="overflow: hidden;">
              ${getCardContent( t.subtopics[0] )}
          </div **viewFrame >
        </div **topicCenterFrame>
    </div **topicFrame> 
    ` ;
  return str;
}

function showTopic(i){jumpTo( "topicSelect", 1, "", `?i=${i}` )}  // put up topic page for topic i

 

  // ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  // ^^^^^^^^^^^^^^^^^^^^^^^^^^ END OF SIMPLIFIED TOPIC-BOX ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

 


// _________________ pull the trigger to create the pagee _______________________


                                    createPage();








