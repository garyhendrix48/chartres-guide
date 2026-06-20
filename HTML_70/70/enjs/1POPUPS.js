var pageContentString = "<br><br><br><br><br><br><h1>The Auxilary Pages</h1><br>";

function pageContentFunction(){};


var popupList;
var i=0;
var key;
var popupObject;
var type;
var pageContentString="";;



var str=`<br><br><br><br><br><br><br><br>
         <h1>auxiliary Pages of the Chartres Guide</h1>
         <h1 fontSize="70%">Non-Topic/Outline Pages</h1>
         <br><br>`;

function displayNextPopup()
{
  if (i >= popupList.length){ return };
  key = popupList[i];
  i++;
  popupObject =  popUpEntries[ key ];
  type = popupObject.type;
  switch ( type )
  {
    case "glossary":
      // glossary entries are not considered to be popups here.  They print on their own page.
      displayNextPopup();
      break;
    case "local" :
      addPage( type, local(popupObject) );
      break;
    case "file" :
      loadJSfile( popupObject.fileSrc );
      break;
    case "topic" :
      // topics appear in a list of their own, so skip them here
      displayNextPopup();
      break;
    case "external" :
      addPage( type, external(popupObject) );
      break;
    case "eval" :
      addPage( type, textForEval(popupObject));
      break;

    default:
      error("Bad popup type.  type=" + type);
  } 
}




function loadJSfile( file )
{
  var base_root = onIndexPage() ? "" : "../";
  var base_page_js = base_root + VERSION + "/" + language + "js/";

  pageContentString="no page loaded";
  var script = document.createElement('script');
  script.onload = onLoadScript;
  document.head.appendChild(script); 
  script.src = base_page_js + `${file.split(".")[0]}.js`;    // once the file loads, the onLoadScript function will be called
}



function onLoadScript()
{
  addPage( "file", pageContentString );
}


function addPage( type, pageHTML )
{
  var pageDiv;
  contentDiv=window.document.getElementById("content");
  pageDiv = document.createElement("div");
  pageDiv.innerHTML="<clear-></clear-><hr><red->PAGE CODE: " + key + " type=" + type + "</red-><hr>" + pageHTML;
  contentDiv.appendChild( pageDiv );
  displayNextPopup();
}


function external( popupObject )
{
  return `This is a link to an external page at ${popupObject.fileSrc}<br>
          We display our title: ${fixSpecialCharacters(popupObject.title)}<br>`
}

function local( popupObject )
{
  return `<h1>${popupObject.title}</h1>${popupObject.localHTML}`
}


function textForEval( popupObject )
{
  return `This is a link to a page computed at run time.<br>
          We display our title: ${fixSpecialCharacters(popupObject.title)}<br>`
}


function run()
{
  useFullScreen();
  popupList = Object.keys(popUpEntries).sort();
log( "Length of popupList = " + popupList.length );
log( "keys = " + popupList );
  contentDiv=window.document.getElementById("content");
  contentDiv.style="opacity:1; display: block; margin:10px";
  showEditorsVersion=true;
  displayNextPopup();
}



onGuideJSFinished(run);