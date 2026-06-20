var pageContentString = "function";

function pageContentFunction(){};

var photoList;
var i;
var str="<br><br><br><br><br><br><br><br><h1>List of all Photos in the Chartres Guide</h1><br><br>";

function displayAllPhotos()
{
  for (i=0; i<photoList.length; i++)
  {
    str= str + `
                <photo- >${photoList[i]}</photo->`
  }
  contentDiv.innerHTML=str;
  //window.document.body.innerHTML=str;
}



function run()
{
  photoList = Object.keys(PHOTOS).sort();
  contentDiv=window.document.getElementById("content");
  contentDiv.style="opacity:1; display: block; margin:10px";
  showEditorsVersion=true;
  displayAllPhotos();
}


onGuideJSFinished( run );