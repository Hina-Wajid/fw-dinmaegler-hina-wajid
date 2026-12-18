//this component has image as background and then a layer of color on top
//and content/children will be centered
import "./maskedbanner.css"
export default function MaskedBanner({ children }) {

    return (
        <>
            <div id="maskedbanner">
                {children}
            </div >


        </>
    );
}