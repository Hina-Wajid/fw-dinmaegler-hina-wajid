//this wrapper compontent can be used if you only will give bg color or bg image. 
export default function UniformBlockSection({ children, bgprop = "bg-white", backgroundImage = undefined }) {
    let classes;
    let styling;

    if (backgroundImage) {
        classes = `bg-cover bg-center bg-no-repeat min-h-[360px]`;
        styling = { backgroundImage: `url(${backgroundImage})` }
    }
    else {
        classes = bgprop;
        styling = {}
    }

    return (
        <>
            {/* tailwind renders first derfor vi skal gøre genem inline styling */}
            <section className={`${classes} py-8 border border-solid outline-amber-700`} style={styling}>
                <div className="max-w-7xl mx-auto grid grid-cols-12 gap-4 border border-solid outline-green">
                    {children}
                </div>
            </section >
        </>);
}
/* undefinded is a falsee min-h-90*/