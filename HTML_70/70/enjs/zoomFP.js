

pageContentString = "";


safeSetTimeout(drawZoomPage, 1);

function drawZoomPage()
{
   safeSetTimeout(drawFloorPlan,1)
   safeSetTimeout(adjustNavBar,10);
   safeSetTimeout(adjustContentHeight,100);
}