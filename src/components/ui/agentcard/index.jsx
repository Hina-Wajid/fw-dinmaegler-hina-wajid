import Image from "next/image";
import "./agentcard.css"
import { IconEmail, IconLinkedin } from "@/components/layout/icons"
export default function AgentCard({ agent }) {

    const image_url = "https://dinmaegler.up.railway.app/file-bucket" + agent.image.path;

    return (
        <>
            <article className="article_card col-span-4 py-4">
                <Image src={image_url} width={agent.image.width} className="aspect_card" height={agent.image.height} alt="" />
                <div className="p-3 justify-center">
                    <h2 className="font-bold agent_heading">{agent.slug}</h2>
                    <p className="agent_p">{agent.title}</p>
                    <p className="flex justify-center gap-2 agent_span">
                        <IconEmail />
                        <IconLinkedin />
                    </p>

                </div>
            </article >

        </>
    );
}

/*  {
   "id": "5060fd48-a957-48d3-8fe1-5d14c7adab1d",
   "name": "Peter Sørensen",
   "slug": "peter-soerensen",
   "title": "Ejendomsmælger, MDMS",
   "phone": "+45 7070 4012",
   "email": "peter@dinmaegler.com",
   "description": "Det gør heller ikke mere. Men hvor vi nu overbringer denne størrelse til det søgeoptimering handler om, så kan der fortælles op til 3 gange. Hvis det er træet til dit bord der får dig op, er det snarere varmen over de andre. Selv om hun har sat alt mere frem, og derfor ikke længere kan betragtes som den glade giver, er det en nem sammenstilling, som bærer ved i lang tid.",
   "createdAt": "2026-10-01T10:57:00.000Z",
   "image": {
     "path": "/peter.jpg",
     "width": 500,
     "height": 333
   }
*/
