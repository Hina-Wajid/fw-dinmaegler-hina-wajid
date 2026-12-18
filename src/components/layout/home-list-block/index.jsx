import { getHomesByLimit } from "@/data-access-layer/homes";
import ArticleCard from "../../ui/article-card";
import SectionGrid from "@/components/ui/section-grid";
import Link from "next/link";
export default async function HomeListBlock() {

    const assorted = await getHomesByLimit();
    return (
        <>
            <article className="col-span-12 text-center my-10">
                <h2 className="text-[34px] font-bold">Udvalgte Boliger</h2>
                <p>There are many variations of passages of Lorem Ipsum available but the this in majority have suffered alteration in some</p>
            </article>

            {assorted.data && assorted.data.map((home) => <ArticleCard key={home.id} home={home} />)}

            <div className="col-span-12 text-center my-10">
                <Link href="/home-list" className="navy-background-white-text center text-bold p-4" >Se alle boliger</Link>
            </div>
        </>);
}
