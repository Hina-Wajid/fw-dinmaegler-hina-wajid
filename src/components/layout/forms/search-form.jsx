"use client"
export default function SearchForm() {
    return (
        <><div className="bg-white px-4 py-3.5">
            <h2>Søg blandt 158 boliger til salg i 74 butikker</h2>
            <h3>Hvad skal din næste bolig indeholde</h3>
            <form className="flex gap-4">
                <div>
                    <label>
                        <input className="w-3xl border-solid bg-white outline py-1" type="text" name="search-keyword" placeholder="Søg på fx. glaskeramisk komfur, bryggers, kælder eller lignende" defaultValue={""} />
                    </label>
                </div>
                <button type="submit" className="bg-[#162A41] text-white text-bold px-4 py-1">
                    Søg
                </button>

            </form>
        </div>
        </>
    );
}
