//this component has image as background and then a layer of color on top
//and content/children will be centered
import "./imagewithlayer.css"
export default function ImageWithLayer({ children }) {

    return (
        <>
            <div id="banner">
                {children}
            </div >


        </>
    );
}