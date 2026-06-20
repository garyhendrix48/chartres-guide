
pageContentString = `


<h1>Slide Show</h1>

<h1 style="font-size:100%">of all major photos in the guide</h1>
<br><br>
<div style="text-align: center;">
  <button style-"text-align:center" onclick="javascript:jumpTo('slideShow.html')">Show Full-Screen</button>
</div>
<br>
<div id="displayArea" style="width:100%; "></div>
`;





function pageContentFunction(){};


var ssPhotoList;
var i;
var displayArea;

function displayNextPhoto()
{
    displayArea = window.document.getElementById("displayArea");
    displayArea.innerHTML = 
    `<photo- width="100%">${ssPhotoList[i]}</photo->`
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
  scramble();
  displayNextPhoto();
}

//onGuideJSFinished(runSlideShow);
safeSetTimeout(runSlideShow, 100);

