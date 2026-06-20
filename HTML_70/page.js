console.log("PAGE.JS loading");
function getLatestVersion()
{
  var script = document.createElement('script');
  document.head.appendChild(script); 
  script.src = `../version.js?${Date.now()}` ;
}

getLatestVersion();