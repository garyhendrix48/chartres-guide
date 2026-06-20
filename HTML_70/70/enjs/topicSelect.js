

pageContentString = "function";

function pageContentFunction()
{
  var k;
  var topicIndex = parseInt(parameterFromURL("i"));
  var t = topics[topicIndex];
  var str = `<h1>${t.text[language]}</h1>
             <hr style="height:4px; background-color:blue">`;

  for (k=0; k<t.subtopics.length; k++)
  {
    str = str + subtopicCard(t.subtopics[k])
  }
  setTimeout(adjustContentWidth(),100);
  return str;
}


function subtopicCard(stObject)
{
  SELECTED = (stObject == allSubtopics[currentSubtopic]) ? "selectedTopic" : '';

  var str =  `
   <div class="subtopicFrame" onclick="jumpTo(${stObject.index})" 
        <div class="topicCenterFrame" >
          <div class="tight ${SELECTED}">
               <b>${stObject.text[language]}</b>
          </div **topicTtitle> 
          <div class="viewFrame" style="overflow: hidden;">
              ${getCardContent( stObject )}
          </div **viewFrame >
        </div **topicCenterFrame>
    </div **topicFrame> 
    ` ;
  return str;
}

function getCardContent( st )        // st is a subtopic object
{
  var str = st.cardPhoto;
  if ( str == "") // no photo file specified, so return text of suptopic title in a div with padding
  {return `<div class='tight' style='padding: ${cardHeight/10}px;'>Photo needed for <u>${st.text[language]}</u></div>`}; 
 
  if ( str.search(/\./) < 0 )  { str = str + ".jpg" };  // if there is a "." in the string, assume file-type specified and don't add jpg

  return `<img class='tight' src='../${VERSION}/photos/cards/` + str + "' height='" + cardHeight + "px'>";
}
  
