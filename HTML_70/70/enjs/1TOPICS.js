// js code for developer's page to dump all topic pages (pages from outline) as text


var pageContentString = "function";

function pageContentFunction(){return false};

var localHref;
var ii=0;


function loadJSfile(name)
{
  var base_root = onIndexPage() ? "" : "../";
  var base_page_js = base_root + VERSION + "/" + language + "js/";

  var script = document.createElement('script');
  script.onload = onLoadScript;
  document.head.appendChild(script); 
  script.src = base_page_js + `${name}.js`;    // once the file loads, the onLoadScript function will be called
}



function onLoadScript()
{
  var pageDiv = document.createElement("div");
  pageDiv.innerHTML="<clear-></clear-><hr><red->PAGE CODE: " + localHref + "</red-><hr>" + pageContentString;
  contentDiv.appendChild( pageDiv );
  getNextPage();
}


function getNextPage()
{
  ii++;  // starts at 1.  0 is for home page.
  if( ii<allSubtopics.length )
  {
     localHref = allSubtopics[ii].href;
     if ( localHref.charAt(0) =="*" ) { localHref = localHref.substring(1) }
     log("localHref = " + localHref);
     if ( ["", "glossary", "search", "1DEVELOPER", "slideShow"].includes( localHref) )
     {  getNextPage() } // skip computed pages
     else
     {
       loadJSfile(localHref);
     }
  }     
}

function run()
{
  log("in showContent");
  contentDiv=window.document.getElementById("content");
  contentDiv.style="opacity:1; display: block; margin:10px";
  contentDiv.innerHTML="<br><br><br><br><br><br><h1>The Topic Pages</h1><br>"
  showEditorsVersion=true;
  showRouteInfo=true;
  setTimeout( getNextPage, 1);
}


onGuideJSFinished(run);