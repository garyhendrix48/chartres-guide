

// NOTE:  This .js page is unlike most other .js files that are used to create pages in Chartres Guide.
// It does not have the data in the pageContentString, but rather just has code that runs and renders the page.

pageContentString = "function";

function pageContentFunction(){};

var expand=true;
var buttonText;
var href;

function doGlossary()
{
  var divContent = document.getElementById("content");
  var str = button()  + "<h1>Glossary</h1>";
  var comment;


  for (var [key, value] of Object.entries(glossaryEntries)) 
  {
   if ( expand )
   {
     comment="";
     if ( value.comment != "" ){ comment = `<p>${value.comment}</p>` };
     str = str + `<div><p><b>${value.word}: </b>${value.definition}</p>${comment}<clear-></clear-></div>` ;
   }
   else
   {
     href = url4jumpTo('glossaryItem', true, '', `?w=${encodeURIComponent(value.word)}`, value.word);
     str = str + `<br><a  href="${href}">${value.word}</a>`;
   }
  }
  divContent.innerHTML = str;
}


function button()
{
  return `<button style="float: right" type='button' onclick="toggle()">${buttonText}</button>`;
}

function toggle()
{
log("in togggle");
  expand = ! expand;
  buttonText = expand ?  "Show words only" : "Expand all" ;
  doGlossary();  
}



onGuideJSFinished(toggle);

