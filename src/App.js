import Gallery from "./components/Gallery";

import serum from "./assets/images/serum.avif";
import moisturizer from "./assets/images/moisturizer.avif";
import skcare from "./assets/images/skcare.avif";
import primer from "./assets/images/primer.avif";
import sunscreen from "./assets/images/sunscreen.avif";
import toner from "./assets/images/toner.avif"


function App(){
    var arr=[
    {img:serum},{img:moisturizer},{img:skcare},{img:primer},{img:sunscreen},{img:toner}
]
    return(
        <div className="gallery_header">
            <h1>IMAGE GALLERY</h1>
            <div className="gallery_1">   
       {
         arr.map(function(item){
           return(
                 <Gallery img={item.img}></Gallery>
           ) 
        })}
    </div>
    </div>
    )}
export default App