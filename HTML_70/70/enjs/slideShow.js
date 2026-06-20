
// NOTE:  This .js page is unlike most other .js files that are used to create pages in Chartres Guide.
// It does not have the data in the pageContentString, but rather just has code that runs and renders the page.

pageContentString = "function";

function pageContentFunction(){};


var ssPhotoList;
var i;

function displayNextPhoto()
{
    window.document.body.innerHTML = 
    `<photo- width="100%">${ssPhotoList[i]}</photo->
     <div style="position:absolute; top:0; right:0; z-index:10; background-color:black; border-style:solid; border-color:red; border-width:3px"
          onclick="javascript: history.back()">
         <img src="${URLBase}${VERSION}/icons/down.png" width=40em;"></img>
     </div> `
    i++;
    if (i >= ssPhotoList.length) {i=0; scramble()};
    setTimeout(displayNextPhoto, 5000);
}

function scramble()
{
  var k;
  var r;
  var temp;
  for(k=0; k<ssPhotoList.length; k++)
  {
    temp = ssPhotoList[k];
    r = Math.floor(Math.random() * (ssPhotoList.length + 0.49)); 
    ssPhotoList[k] = ssPhotoList[r];
    ssPhotoList[r] = temp;
  }
}


function runSlideShow()
{
  ssPhotoList = Object.keys(PHOTOS);
  scramble()
  contentDiv=window.document.getElementById("content");
  contentDiv.style="opacity:1; display: block; margin:10px";
  window.document.body.style="background-color:black; color:white";
  contentDivDisplayWidth=viewportWidth;
  displayNextPhoto();
}

onGuideJSFinished(runSlideShow);

