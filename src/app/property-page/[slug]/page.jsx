import { getSingleHome } from "../../../data-access-layer/homes"
export const instant = false;
export default async function PropertyPage({ params }) {
    const { slug } = await params;


    const home = await getSingleHome(slug);

    return (

        <main>
            <h1>{home.data.slug}</h1>
        </main>
    );
}