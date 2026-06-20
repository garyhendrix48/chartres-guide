var pageContentString = "function";

function pageContentFunction(){};




function doGlossary()
{
  var divContent = document.getElementById("content");
  var str = "<h1>Glossary</h1>";
  var comment;

  showEditorsVersion=true;


  for (var [key, value] of Object.entries(glossaryEntries)) 
  {
     comment="";
     if ( value.comment != "" ){ comment = `<div style="text-align: center;"><b>Additional Information</b></div><br>${value.comment}` };
     str = str + `<div>____________________<div style="background-color:#EEEEFF"><p><b>${value.word}: </b>${value.definition}</p></div>${comment}<clear-></clear-></div>` ;
           //        ^-- the reason for the outter <div> is to protect later entries from HTML errors in any one entry.
  }
  divContent.innerHTML = str;
}


onGuideJSFinished(doGlossary);