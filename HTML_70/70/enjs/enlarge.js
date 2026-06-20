var pageContentString = "function";

function pageContentFunction()
{

  var boilerPlate = `<br><br><b style="font-size:90%">Notices:</b><br>
                     Images used in this guide may have been modified from their original sources.  
                     Follow links to image sources in this attribution section to see images as they 
                     were originally created and to learn more about the original photographers and terms of use.  
                     <br><br>
                     The appearance of an image in this guide does not necessarily imply that any licensor 
                     endorses American Friends of Chartres or how an image is used herein.
                     <br><br>
                     We have endeavored to provide accurate attributions and to obtain permissions for every image in this guide.  
                     If we have made a mistake regarding your intellectual property, please contact us at 
                     friendsofchartres@yahoo.com to resolve any issues.
                     <hr>`

  document.addEventListener("guideJSFinished",  insertPhoto);  // insertPost will run after guide.js has finished

  function insertPhoto()
  {
    useFullScreen();
    var e;
    var divStyle = "position:relative; width: 100%; border-style: solid; border-width: 2px; border-color: #9999AA; background-color: black; color: white;";
    var imgStyle =  "width: 100%; border-top: 0px; border-bottom: 2px solid #9999AA; border-left: 0; border-right: 0";
    var photoTag = parameterFromURL( "photoTag" );
    var photo = PHOTOS[photoTag];
    var text;
    var referencedPhoto;
    var overlay;




      // ___________ If using an indirect reference, get some attributes from referenced photo ________
      if (photo.type == "indirect")
      {
        referencedPhoto = PHOTOS[photo.indirectTag];
        photo.src            = referencedPhoto.src;
        photo.attribution    = referencedPhoto.attribution;
        photo.overlays       = referencedPhoto.overlays;
        photo.overlayOpacity = referencedPhoto.overlayOpacity;
        overlay = photo.selectedOverlay ? getPhotoOverlays(referencedPhoto, 0, photo.selectedOverlay, 0)[0] 
                                        : "";
        clearTimeout(referencedPhoto.timeout); // get rid of any overlay cycling
      }







    text = "Our Title: " + photo.title;


log("PHOTO photoTag=" + photoTag + " src=" + photo.src, photo);
log("overlay=" + overlay);
    if ( photo.comment && (photo.commment    != "")) {  text = text + '<br><br>Comment: ' + photo.comment } ;
    if ( photo.attribution && photo.attribution !== "" ) 
                 { text = text + `<span style="word-wrap:break-word;width:100%; font-size: 80%;
                                               font-family: Courier New, Lucida, Console, Monaco, ui-monospace;">`
                               + `<br><br><b style="font-size:90%">Attribution:</b><br>`
                               + photo.attribution + boilerPlate + `</span>` };
    text = text + `<br><br><span style="font-size:80%">tag=${photoTag}<br>fileName=${photo.src}</span>`;

    text = `<div style="padding:1em">${text}</div>`

    var newHTML =  "<div style='" + divStyle + "'>" 
                +    "<img style='" + imgStyle + `' class='photo' src='../${VERSION}/photos/` + photo.src + "'>" 
                +    overlay
                +    text
                +  "</div>";
      document.getElementById("content").innerHTML = newHTML;
      document.body.style.backgroundColor="black";
  }

  onGuideJSFinished(insertPhoto);

  return false;
}

