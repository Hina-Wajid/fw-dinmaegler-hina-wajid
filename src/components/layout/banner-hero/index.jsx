import "../../../app/globals.css"
import SearchForm from "../forms/search-form";

export default function BannerHero() {
    return (
        <div className="relative bg-[url('/hero-home.jpg')] bg-no-repeat bg-center bg-cover h-[850px] flex items-center justify-center">
            <div className="absolute inset-0 bg-gray-200/50 bg-blend-multiply"></div>

            <section className="relative z-10 flex flex-col items-center justify-center w-full max-w-2xl px-4">
                <h2 className="text-center text-3xl font-bold text-white">
                    Søg efter din drømmebolig
                </h2>
                <SearchForm />
            </section>
        </div>


    );
}

/* bg-blend-multiply */