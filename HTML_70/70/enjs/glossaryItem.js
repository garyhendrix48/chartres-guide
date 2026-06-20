// NOTE:  This .js page is unlike most other .js files that are used to create pages in Chartres Guide.
// It does not have the data in the pageContentString, but rather just has code that runs and renders the page.

pageContentString = "function";

function pageContentFunction(){}; // dummy

  function insertDefinition()
  {
    var word =  decodeURIComponent( parameterFromURL( "w" ) );
    var ge = glossaryEntries[ getCanonicalKey( word ) ];
    var additionalText = ( ge.comment == "") ? "" 
                         : `<div style="text-align: center;"><b>Additional Information</b></div><br><br>${ge.comment}`;

    document.getElementById("content").innerHTML =
      `<h1>${ge.word}</h1>
       <p><b>${ge.word}: </b>${ge.definition}</p><br>
       <hr>
       ${additionalText}`
  }



 

  onGuideJSFinished(insertDefinition); // insertPost will run after guide.js has finished
