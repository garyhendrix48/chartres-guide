//                              Code to create pages from js files
// ____________________________________________________________________________________________

console.log("VERSION loading");






                    //  /================================
var VERSION = 70;   // <                  VERSION CONTROL  
                    //  \ ===============================






      // Load and run the appropriate version of guide.js.
      // guide.js will handle the loading of the actual page and various core .js files

function loadLatestVersion()
{
  var script = document.createElement('script');
  document.head.appendChild(script); 
  script.src = `../${VERSION}/guide.js` ;
  document.body.innerHTML="";
}

loadLatestVersion();