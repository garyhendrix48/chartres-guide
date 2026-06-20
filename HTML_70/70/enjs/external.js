


var pageContentString=pageContentFunction();

function pageContentFunction()
{

    useFullScreen();

    var answer;
    var key = parameterFromURL( "w" );
    var ge  = popUpEntries[ key ];

    log("IN EXTERNAL with key=" + key + " title=" + ge.title);

    var answer=
      `<h1>${ge.title}</h1>
       <span style="font-size: 75%"">The information below is presented live from a thrid-party website at ${ge.fileSrc}</span>
       <div>
          <iframe style="background-color: white" width="100%" height="1000px" 
             src="${ge.fileSrc}"
          </iframe>
       </div>
      `
    log("EXTERNAL=" + answer);
    return answer;
  }
