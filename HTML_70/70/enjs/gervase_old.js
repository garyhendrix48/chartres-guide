function gervasePage()
{
  useFullScreen();

  var intro = `
     <h1>Canterbury Cathedral Fire as Described by Garvase</h1>

     <p style="margin-left:20px; margin-right=20px">Presented below is a detailed description of a fire 
     that took place in 1174 at Canterbury Cathedral in England, as recorded by a local monk named Gervase. 
     The content was not developed by American Firends of Chartres and is not under our control.  
     It is imported from a publicly-avaliable Columbia University website at
     https://projects.mcah.columbia.edu/medieval-architecture/htm/sw/ma_sw_prim_gervase.htm</p>
     ` ;

  var iframe = `
         <div>
           <iframe style="background-color: white" width="100%" height="1000px" 
               src="https://projects.mcah.columbia.edu/medieval-architecture/htm/sw/ma_sw_prim_gervase.htm"
           </iframe>
         </div>`

  return intro + (showEditorsVersion ? "<br>IFRAME WITH EXTERNAL CONTENT IS OMITTED<br>" : iframe);
}


pageContentString = gervasePage();

