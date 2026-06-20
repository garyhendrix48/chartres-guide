

pageContentString = `


    <h1>Settings</h1>

    ${buttonsToAcceptOrCancel()}
    <clear-></clear->

 
        <p>You can control how this guide presents information.
        After you make your selections, click "Apply" at the right above for selections to take effect.</p>


    <br style="clear: both"><hr>





    <h2>Font Size</h2>

    <p>Font size for ordinary text may be set to a particular value or automatically scaled to match the width of the display area.
    Selecting "automatic" overrides the particular size selected below.  
    At the current display width, the auto size is <br><span style="font-size: 
    ${Math.max( nativeFont_EM_inPX, widthImpliedFontSize )}px;"><red-><u>this</u></red-></span>.
    </p>

    <div style="max-width:16em; float:left; padding-right: 1em">
      Use automatic selection? 
      ${TFSelector( "Automatically select font size to fit display area,<br>(Ignore font size selected above.)", "autoSizeToggle()", autoFont)}
    </div>
    <div>
      Size if not auto:<br>
      ${control4fontSize()}
    </div>
    <clear-></clear->




    <h2>Color Themes</h2>
    <p>Four color themes are available as illustrated below.  Their names correspond to the type of background used.</p>
    <img width=100% src='../${VERSION}/photos/colorThemes${isNarrowScreen ? "Narrow" : "Wide"}.jpg'</img>
    Select color theme: ${control4colors()}

    <h2>Floor-Plan Display</h2>
    <p>On pages related to a tour of the cathedral, a floor plan can be drawn to indicate the area in the cathedral relevant to the page.
       The floor plan can also be used as a tool to jump to pages relevant to a different point.  
       However, the floor plan takes up space on the page and not everyone finds it useful.
       <br>Show floor plan? 
       ${TFSelector( lingua("displayFpSel"), "mapToggle()", mapMode )}
    </p>





    <h2>Photo Movement</h2>
      <p>Some still images used in this guide are animated  by slow, continuous panning for the purpose of adding visual interest.
      <br>Allow Movement? 
      ${TFSelector( "Make photos more dynamic by adding slow movement?", "KBToggle()", KenBurnsOn)}
     </p>





    <h2>Overlay Speed</h2>
    <p>Some illustrations used in this guide include a number of overlays that sequentially highlight different parts of the image.
      <br>Select progression speed: 
      ${control4overlaySpeed()}
    </p>






   <h2>Home Page Navigation</h2>

   <p>The home page always displays images that represent the major sections of this guide. It can be used in two ways:</p>

   <p><b>Section-page view:</b> The home page shows one image-and-title for each major section. 
     Clicking a section opens a section page displaying image-and-titles for all of the topics within that section. 
     Clicking one of those topic entries opens the selected topic page.</p>

   <p><b>Stacked-topics view:</b> Instead of a single image per section, each section is shown as a stack of topic images. 
     Only one topic image is visible at a time, but you can browse through the topics in each stack using arrow buttons or swipe gestures. 
     This allows all major topics in all sections to be explored from the home page. Clicking any topic image opens that topic's page.</p>

     Select: ${control4useCardStacks()}






   <h2>Sidebar Background</h2>

   <p>When using a wide screen, the guide displays a sidebar at the left of the primary text.  
      By default, the sidebar background displays stained glass from the cathedral, but the background can also be left blank.</p>

    Show stained glass?  ${TFSelector( "", "sidbarGlassToggle()", sidebarGlass)}

    <br><br>
    ${buttonsToAcceptOrCancel()}
   
    <br><br>
`;

