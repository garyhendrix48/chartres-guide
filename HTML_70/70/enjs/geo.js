

pageContentString = `

 <img src="../${VERSION}/photos/chartresLights.jpg" width="30%" style="float: right; border-style: solid; border-width: 2px; border-color: #9999AA">

<h1>Find Geo Coordinates</h1>

<p>Use this page to see how well your cellphone or computer finds your location on the earth.  
If it works well, we will be able to know where people are in the cathedral.  Once you get your
coordinates, you can cut and paste them into the search area of Google Maps (where you might normally type in "Mexican Resturants").
Then you can see how well the location system works on your device.</p>
<b>

<p>Click the button to get your geo coordinates.  Your browser will ask whether it is OK for the web page to see your location.  
Answer YES or ALLOW to let the page have access to your location info.</p>

<button onclick="getLocation()">Find coordinates</button>

<p id="demo"></p>

<script>
var x = document.getElementById("demo");

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition);
  } else { 
    x.innerHTML = "Geolocation is not supported by this browser.";
  }
}

function showPosition(position) {
  x.innerHTML = "Latitude: " + position.coords.latitude + 
  "<br>Longitude: " + position.coords.longitude    +"<br><br>"
   +"Stick this into the Google maps search area:<br>"
   + position.coords.latitude
   + ", "
   + position.coords.longitude;
}
</script>


`;

