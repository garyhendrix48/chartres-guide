// NOTE:  This .js page is unlike most other .js files that are used to create pages in Chartres Guide.
// It does not have the data in the pageContentString, but rather just has code that runs and renders the page.

pageContentString = "function";

function pageContentFunction(){};

function insertPopUp()
{
    var key = parameterFromURL( "w" );
    var localHTML;
    var ge  = popUpEntries[ getCanonicalKey( key ) ];
    
    if (ge)
    { switch ( ge.type )
      {
        case "local":
          localHTML = ge.localHTML;
          break;
        case "eval":
          localHTML = eval( ge.expression );
          break;
        default:
          localHTML = "<br><br><br><br><br><br><br><br>ERROR in arguments sent to popup.html";
       }
    }
    else {localHTML = "<br><br><br><br><br><br><br><br>ERROR in arguments sent to popup.html"}

    document.getElementById("content").innerHTML =
      `<h1>${ge ? ge.title : "ERROR"}</h1>
       <hr>
       ${localHTML}`
}


onGuideJSFinished(insertPopUp);  // insertPost will run after guide.js has finished