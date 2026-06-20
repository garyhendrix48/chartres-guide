



var hits = [];
var phrase1;
var phrase2;
var clipMargin = 40;
var clip;
var wholeWordOnly = true;
var theIndex;
var theAuxIndex;
var pageDiv;
var popupList;
var glossaryList;










var pageContentString="function";

function pageContentFunction()
{
log("in pageContentFunction");

var searchPageHTML =

`
<h1>Search</h1>

<table>
  <tr><td>Look for this word or phrase:</td>
      <td><input type="text" id="phrase1"></td>
      <td ><span style="white-space:nowrap"><input type="checkbox" id="cs1">Case&nbsp;sensitive</span>
          <br><input type="checkbox" id="ww1" checked>Whole&nbsp;word</td>
  </tr>
  <tr><td colspan=3></td></tr>
  <tr><td><select id="op">
             <option value="and" selected>and</option>
             <option value="or">or</option>
           </select> (optionally)
           this word or phrase:</td>
       <td><input type="text" id="phrase2"></td>
       <td><input type="checkbox" id="cs2">Case&nbsp;sensitive
          <br><input type="checkbox" id="ww2" checked>Whole&nbsp;word</td>
       <tr><td>&nbsp;</td></tr>
       <tr><td colspan=2><input type="checkbox" id="snippit">Show snippets from mtches</td>
           <td><button onclick="doTheSearch()">Search</button></td></tr>
</table>
<br><br>
<div style="background-color: yellow; color: black; padding: 1em; display: inline-block">
Here are some non-English characters and words you may wish to cut and past into your search:<br>
À à Â â Æ æ Ç ç È è É é Ê ê Ë ë Î î Ï ï Ô ô Œ œ Ù ù Û û Ü ü € <br>
Belle-Verrière, Benoît, Châsse, Châtelus, Chéron, Façade, Ferrières-en-Gâtinais, Lèves, Père, Piéta, Rémi, Vendôme
</div>
<br><br>
<div id="searchResults"></div>
`



//-------------------------------------------------------------------------------------------
//                    INITIALIZE PAGE.   LOAD CONTENTS OF ALL PAGES FOR SEARCH
//-------------------------------------------------------------------------------------------


function initializeSearchPage()   // wait until various resource files have loaded
{
  if ( logResourceFileLoaded("dummy") )
  { runSearchPage() }
  else
  { setTimeout( initializeSearchPage, 100)  }
}

function runSearchPage()
{
log("Entering runSearchPage");
   contentDiv.innerHTML=searchPageHTML;
   showEditorsVersion=true;
   pageDiv = document.createElement("div");
   pageDiv.style = "display:none";
   whenSettled(loadTopicPageContentStrings);
   // loadAuxPageContentStrings(); <=== In orter to avoid async processing interaction, this now waits for event handler
   // loadGlossaryContentStrings() <===  dito
}



initializeSearchPage ();  // Start loads

return false;
} // end of pageContentFunction













//                                                             LOAD TOPIC PAGES
//                                                             ~~~~~~~~~~~~~~~~~

function loadTopicPageContentStrings()
{
    theIndex=0;  // 0 never used.
    getNextTopicPage();
}


function getNextTopicPage()
{
  var href;
  theIndex++;
  if( theIndex < allSubtopics.length )
  {
     href = allSubtopics[theIndex].href;
     if ( href.charAt(0) =="*" ) { href = href.substring(1) }
     if ( ! okTopic( href ))
     {  getNextTopicPage() } // skip computed pages
     else
     {
       loadTopicJSfile(href);
     }
  } 
  else{ document.dispatchEvent(new Event("topicPagesLoaded"));}   
}

function loadTopicJSfile(name)
{
  var script = document.createElement('script');
  script.onload = onLoadTopicJS;
  document.head.appendChild(script); 
  script.src = `../${VERSION}/${language}js/${name}.js`;    // once the file loads, the onLoadTopicJS function will be called
}


function onLoadTopicJS()
{
  allSubtopics[theIndex].pageContentString = pageContentString;
  pageContentString = "SEARCH";  // for normal processing in guide.js
  getNextTopicPage();
}






//                                                                LOAD AUX PAGES
//                                                               ~~~~~~~~~~~~~~~~~


function loadAuxPageContentStrings()
{
log("In loadAuxPageContentStrings");
    popupList = Object.keys(popUpEntries).sort();  // this is a list of keys, not popup objects
    theAuxIndex = -1;
    getNextAuxPage();
}


function getNextAuxPage()
{
  var href;
  var pItem;
  theAuxIndex++;
  var skip = false;
  if( theAuxIndex >= popupList.length )
  {  document.dispatchEvent(new Event("auxPagesLoaded")); 
     return;
  }
  pItem = popUpEntries[popupList[theAuxIndex]];
log("AUX key=" + pItem.key, okTopic(pItem.key));
  switch ( pItem.type )
        {
          case "local":
            pItem.pageContentString = `<h1>${pItem.title}</h1> ` +  pItem.localHTML ;
            break;
          case "file" :
            href = pItem.fileSrc;
            if ( href.charAt(0) =="*" ) { href = href.substring(1) }
            if ( href.indexOf(".") > 0 ){ href= href.substring( 0, href.indexOf(".") ) };
            if ( okTopic(pItem.key) ){ loadAuxJSfile(href);  skip = true}
            break;
          case "topic" : 
          case "external" :
          case "eval":
          case "glossary":
            break;
          default:
            error("In AUX SEARCH, 'type' error with type=" + pItem.type);
        } 
        if ( skip ){return};
        getNextAuxPage();
}


function loadAuxJSfile(name)
{
  var script = document.createElement('script');
  script.onload = onLoadAuxJS;
  document.head.appendChild(script); 
  script.src = `../${VERSION}/${language}js/${name}.js`;    // once the file loads, the onLoadAuxJS function will be called
}


function onLoadAuxJS()
{
  popUpEntries[popupList[theAuxIndex]].pageContentString = pageContentString;
  pageContentString = "SEARCH";  // for normal processing in guide.js
  getNextAuxPage();
}









//                                                                LOAD GLOSSARY ENTRIES
//                                                                ~~~~~~~~~~~~~~~~~~~~~

function loadGlossaryContentStrings()
{
    var gItem;
    glossaryList = Object.keys(glossaryEntries).sort();  // this is a list of keys, not glossary objects 
    for (let i=0; i<glossaryList.length; i++)
    {
       gItem = glossaryEntries[glossaryList[i]];
       gItem.pageContentString = `${gItem.word}: ` +  gItem.definition + " " + gItem.comment;
    }

   contentDiv.style.paddingLeft="1em";
   contentDiv.style.paddingRight="1em";
}




//--------------------------------------------------------------------------------------------------
//                              SEARCHING
//-------------------------------------------------------------------------------------------------



function doTheSearch()                                   // SEARCH ALL AND SHOW
{
  hits = [];
  phrase1 = RE4search( 1 );
  phrase2 = RE4search( 2 );

  if ( phrase1 == "" )
  {  
      window.document.getElementById("searchResults").innerHTML = "<br>The first word or phrase must not be blank." ;
      return;
  };

  searchTheTopics();
  searchTheAux();
  searchTheGlossary();
  showSearchResults();
}



function searchTheTopics()                                   // SEARCH TOPIC PAGES
{
  var href;

  for( let i=1; i<allSubtopics.length; i++ )
  {
     href = allSubtopics[i].href;
     if ( href.charAt(0) =="*" ) { href = href.substring(1) }
     if ( okTopic( href ) )
     {
       pageDiv.innerHTML= allSubtopics[i].pageContentString; 
       consider( "topic", i, pageDiv.textContent );
     }
  }    
}

function okTopic( href ) { return ! ( ["", "glossary", "search", "settings", "slideshow", "*slideshow", "slideshowpre", "*slideshowpre"].includes( href ) ) }




function searchTheAux()                                     // SEARCH AUX PAGES
{
  var pageContentString;
  var pItem;
  var textContent;

  for( let i=0; i <popupList.length; i++ )
  {
     pItem = popUpEntries[popupList[i]];
     pageContentString = pItem.pageContentString;
     if (pageContentString && okTopic(pItem.key))
     {
       if ( pItem.fileSrc && ( pItem.fileSrc.search("#") > 0 ) )
       { }// do nothing.  This is a reference to a file with an anchor.  Redundant to non-anchor case.
       else
       {
         pageDiv.innerHTML= pageContentString; 
         textContent = pageDiv.textContent;
         consider( "ref", pItem.key, textContent );
       }
     }
  }    
}


function searchTheGlossary()                                 // SEARCH  GLOSSARY
{
  var pageContentString;
  var gItem;
  var textContent;

  for( let i=0; i <glossaryList.length; i++ )
  {
     gItem = glossaryEntries[glossaryList[i]];
     pageContentString = gItem.pageContentString;
     if (pageContentString )
     {
       pageDiv.innerHTML= pageContentString; 
       textContent = pageDiv.textContent;
       consider( "glossary", gItem.key, textContent );
     }
  }    
}



// ----------------------------------------------------------   SEARCH HELPER FUNCTIONS



function consider( referenceType, referenceKey, pageText )
{
   var op = window.document.getElementById("op").value;
   var instances = [];
   instances = findMatchesInString( phrase1, pageText );
   if ( op == "and" ){ instances = andFilter( phrase2, pageText, instances )};
   if ( op == "or"  ){ instances =  orFilter( phrase2, pageText, instances )};
   if ( instances.length > 0 )
   {
     hits[hits.length] = { type: referenceType, key: referenceKey, instances: instances, pageText: pageText}
   };
}


function findMatchesInString( regExp, string )
{
  var instances = [];
  var match = true;
  var m2;
  var clipIndexL;
  var clipIndexR;
  if ( regExp == "" ){ return instances };
  while( match )
  {
    match = regExp.exec(string);
    if  ( match )
    {
      clipIndexL = match.index-clipMargin;
      if ( match.index < clipMargin )
      { clipIndexL = 0;  }
      else
      {
         m2 = /\w\b/.exec(string.substring(clipIndexL));
         if ( m2 && m2.index <  clipMargin ){ clipIndexL = clipIndexL + m2.index +2 }
      }

      clipIndexR = match.index+ match[0].length + clipMargin;
      m2 = /\w\b/.exec(string.substring(clipIndexR-1));
      if ( m2 && m2.index <  20 ){ clipIndexR = clipIndexR + m2.index }


      clip = "~~" + string.substring( clipIndexL, match.index ) 
             + "<b>" + match[0] + "</b>" 
             + string.substring( match.index+ match[0].length,   clipIndexR )
             + "~~";
      instances[instances.length] = clip;
      string = string.substring(match.index + match[0].length) ;
    }
  }
  return instances;
}


function andFilter(  regExp, string, prevInstances )
{
  var newInstances;
  if (regExp == ""){ return prevInstances };  // regExp=="" indicates no additional filter
  if ( prevInstances.length == 0 ){ return [] };
  newInstances = findMatchesInString( regExp, string );
  if ( newInstances.length == 0 ){ return [] };
  newInstances = prevInstances.concat( newInstances );
  return newInstances;
}




function orFilter(  regExp, string, prevInstances )
{
  var newInstances;
  if (regExp == ""){ return prevInstances };  // regExp=="" indicates no additional filter
  newInstances = findMatchesInString( regExp, string );
  newInstances = prevInstances.concat( newInstances );
  return newInstances;
}






function RE4search( index )  // Get a reggular expression that will search for the word/phrase in text box
{
  var left = "";
  var right = "";
  var caseSensitive = document.getElementById("cs"+1).checked ? "" : "i";
  var wordBreak     = document.getElementById("ww"+1).checked ? "\\b" : "";
  var x = document.getElementById("phrase"+1).value;
  if ( x == "" ){ return "" };
  if ( isLetterOrDigit( x.substring(0, 1))){ left = wordBreak };
  if ( isLetterOrDigit( x.substring(x.length-1, x.length))){ right = wordBreak };
   
  x = RegExp.escape(x);
  x = left + x + right;
  x = RegExp( x, caseSensitive  );
  return x;
}


function isLetterOrDigit( c )
{
  c = c.charCodeAt(0);
  return (    ( c >= 48 && c <= 57 )    // digits
           || ( c >= 65 && c <= 90 )    // cap letter
           || ( c >= 97 && c <= 122) ); // lower case letters
}



// ------------------------------------------------------------------------------------------------------------------------
//                                                         SHOW RESULTS
//--------------------------------------------------------------------------------------------------------------------------


function showSearchResults()
{
  var instances;
  var str="";
  var h;
  var d;
  sortHits();
  for (let i=0; i< hits.length; i++)
  {
     h = hits[i];
     instances = h.instances;
     str=str + `<br><br>${hitLink(h)} &nbsp; score=${instances.length}`;
     if ( document.getElementById("snippit").checked )
     {  for( let j=0; j<h.instances.length; j++ )
       {
         str=str + "<br>" + (j+1) + ":  " + instances[j];
       }
     }
  }
  if ( str == "" ) {str = "No matches found" };
  d = window.document.getElementById("searchResults");
  d.innerHTML = str;
}


function hitLink( hit )
{
  var key = hit.key;
  var displayText="";
  var src="";
  var object;
  var string;
  switch ( hit.type )
  {
    case "topic":
        object = allSubtopics[key];
        displayText = "Topic Page: " + object.topic.text[language] + ": " + object.text[language];
        src =  url4jumpTo( key, true, "", "",  object.text[language]);
        break;
    case "ref":
        object = popUpEntries[key];
        switch ( object.type )
        {
          case "local":
            displayText = "Auxiliary Page: " + object.title;
            break;
          case "file":
            displayText = "Auxiliary Page: " + extractTitle( object.pageContentString );
            break;
          default:
             error("in search.html, reference-type error in link to an auxiliary page");
             displayText = "<b>ERROR (ref type)</b>";
        }
        src = url4ref( key );
        break;
    case "glossary":
      object = glossaryEntries[key];
      displayText = "Glossary Entry: " + object.word;
      src = url4jumpTo("glossaryItem.html", true,"",`?w=${encodeURIComponent(key)}`, object.word);
      break;
    default:
      displayText = "<b>ERROR (bad hit type)</b>";
  }
  string = `<a href="${src}" target="_blank">${displayText}</a>`;
  return string;
}


function extractTitle( string )  // Looks in htlm of page for first <h1> and assumes that is the title
{
  var i;
  var j;
  i = string.search( "<h1" );
  if (i<0) {return "TITLE UNKNOWN"};
  string = string.substring(i);
  i = string.search( ">");
  j = string.search( "</h1" ); 
  if ( i >= 0 && j>i ){ return string.substring(i+1, j)  }
  return "TITLE UNKNOWN";
}

function sortHits()  // hits with more instances come first
{
  hits.sort(function(a,b){ return b.instances.length - a.instances.length})
}

// ---------------------------------------------------------------------------------------------------------------
//                                         EVENT LISTENERS
// --------------------------------------------------------------------------------------------------------------

loadAuxPageContentStrings( );  

loadGlossaryContentStrings( );  

