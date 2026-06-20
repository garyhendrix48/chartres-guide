

pageContentString = `


<br>
<h1 style="line-height: 0;">Menu</h1>
<h1 style="font-size:120%; line-height: 0.8;">of Principal Pages</h1>

<div id="menu" style="margin: 0 auto;"></div>


`;



function delayAction()
{
  if (window.document.getElementById("menu")==null){setTimeout(delayAction, 100);return};
  window.document.getElementById("menu").innerHTML = "<hr>" + getTopicList();
}

setTimeout(delayAction, 100);