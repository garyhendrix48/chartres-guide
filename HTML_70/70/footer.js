// ==========================  JS for the FOOTER of all pages except the index page.  ===========

function footerHTML()
{
  var HTML;
  var cols = 
    `
     <td valign='top'>
         <b>Contact Us</b><br>
         <a href="https://friendsofchartres.org/">American Friends of Chartres</a><br>
         4005 Wisconsin Avenue, NW<br>
         P.O. Box 5921<br>
         Washington, DC 20016<br><br>

         Email:<br>friendsofchartres@yahoo.com<br>
         Phone: 202.333.9352<br>
     </td>
     <td>&nbsp;</td>
     <td valign='top'>
         <b>Tax Status</b><br>
         American Friends of Chartres is a
         501(3)(c) non-profit organization.
         Thus, all contributions are tax
         deductible in the United States
         to the extent allowed by law.
         <br><br>
         In memory of 
         <a href="${url4jumpTo('griffith.html', true)}">Colonel Welborn Griffith Jr.</a>
         <br><br>This website uses <b>NO COOKIES</b>
          <br>and collects no personal information,
          <br>except on-line donations payment data.
     </td>
    `

if (viewportWidth < 600)
{
  HTML =
         `<a href="https://friendsofchartres.org/"><img src="${URLBase}${VERSION}/photos/AFC_logo-with-text.jpg" 
              style="float:left; border-style: solid; border-color: blue; border-width:3px"></a>`
         + `<table width=100%><tr>${cols}</tr></table>`;
}
else
{
  HTML =
 `<table width="${Math.min(fontWidth*100, viewportWidth)}px">
   <tr>
     <td valign='top'>
         <a href="https://friendsofchartres.org/"><img src="${URLBase}${VERSION}/photos/AFC_logo-with-text.jpg" 
              style="float:left; border-style: solid; border-color: blue; border-width:3px"></a>
     </td>
    ${cols}
   </tr>
  </table>`
}

return  HTML + 
        `<br>
         <div style="float:right">
           COPYRIGHT&nbsp;ALL&nbsp;RIGHTS&nbsp;RESERVED&nbsp;| <span style="font-size: 70%">Platform&nbsp;by&nbsp;ggHendrix</span>
           <button onclick="textPage()">&nbsp;</button>
           <br><br>
         </div>
         <span style="font-size: 70%">StOR_${stOfRecord} c_${currentSubtopic} v_${VERSION}</span>
         <br><br>
        `
}




//_______________________________________ keep at bottom of file _____________________________

logResourceFileLoaded( "footer" );

//_____________________________________________________________________________

