

pageContentString = `


<h1>Music Playlist</h1>

<photo- width="66%">aveMarisStellaMusic</photo->

<P>The tracks of music played on this website are listed below, along with their sources.  We are grateful to the artists who performed these works and who have made them available through Wikimedia Commons.</p>

<p>The tracks here are primairly Gregorian chants.  Although they are named for Pope Gregory I, who reigned from 590 to 604, they were likely composed and codified during the 9<sup>th</sup> and 10<sup>th</sup> centuries. To standardize church liturgy across Europe, Charlemagn encouraged the clerics to record the chants in written form.</p>
<clear-></clear->



${musicAttributions()}

`;

function musicAttributions()
{
log("in musicAttributions")
  var str = "";
  var me;  // me is musical entry
  var playLink;
  var words;
  for (let i=0; i<musicPlaylist.length; i++)
  {
     me = musicPlaylist[i];
     playLink = `<a href="javascript:playTrack(${i})">Play</a>`
     words =  `<a href="javascript:musicWords(${i})">Words</a>`
     str = str + `<div style="font-size: 130%">${me.src.split('.')[0]} &nbsp; ${playLink} &nbsp; ${words}</div>`;
     str = str + `<div style="margin-left:1em; margin-bottom:0.5em">
                     ${me.comment}<br><br>
                     ${me.attribution}<br><br><div id="w${i}"></div></div><br>`;
  }
  return str;
}

function musicWords(trackIndex)
{
  var divElem = document.getElementById("w" + trackIndex);
  divElem.outerHTML=`<div id="w${trackIndex}" style="border-style: solid; border-width: 2px; padding:10px">
                        ${musicPlaylist[trackIndex].words}
                     </div>`;
}
