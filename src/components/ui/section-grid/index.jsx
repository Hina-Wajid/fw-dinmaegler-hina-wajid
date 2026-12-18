//this wrapper with section with padding top-bottom
// and a grid wrapper with 12 columns
export default function SectionGrid({ children }) {
    return (
        <section className="py-8">
            <div className="max-w-7xl mx-auto grid grid-cols-12 gap-4">
                {children}
            </div>
        </section>
    );
}