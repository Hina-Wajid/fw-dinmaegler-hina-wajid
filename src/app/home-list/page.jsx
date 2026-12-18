import { getAllHomes } from "@/data-access-layer/homes";
import ArticleCard from "../../components/ui/article-card";
import SectionGrid from "@/components/ui/section-grid";
import MaskedBanner from "../../components/ui/masked-banner";


export default async function HomeList() {

    const allHomes = await getAllHomes('/homes')
    const allHomestype = typeof (allHomes)

    return (
        <>
            <MaskedBanner >
                <h2 className="text-white text-4xl">Boliger til salg</h2>
            </MaskedBanner>
            <SectionGrid>
                {
                    allHomes.data && allHomes.data.map((home) => <ArticleCard key={home.id} home={home} />)
                }
            </SectionGrid>
        </>);
}