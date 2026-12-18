//this component div has only background color and white font
export default function DivNavyBgWhiteText({ children }) {
    return (
        <div className="bg-[#162A41] text-white py-3">
            {children}
        </div>
    );
}
