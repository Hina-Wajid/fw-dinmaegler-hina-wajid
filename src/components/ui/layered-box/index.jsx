//two different divs
//one div component has three box in cascading manner and 
// the other one has a banner with background image with a colored shadow layer 
// and content in the middle
import "./layeredbox.css"
export default function LayeredBox() {

    return (
        <>
            <div id="parent">
                <div id="one"></div>
                <div id="two"></div>
                <div id="three"></div>
            </div>
            <div id="banner">
                <div id="banner-content">
                    <h1>Hello</h1>
                    <p>description</p>
                </div>
            </div >


        </>
    );
}