import { getAgentsByLimit } from "@/data-access-layer/agents";
import ArticleCard from "../../ui/article-card";
import SectionGrid from "@/components/ui/section-grid";
import Link from "next/link";
import AgentCard from "../../ui/agentcard";

export default async function AgentsListBlock() {

    const assorted = await getAgentsByLimit();



    return (
        <>
            <article className="col-span-12 text-center my-10">
                <h2 className="text-[34px] font-bold">Mød vores engagerede medarbejdere</h2>
                <p>Din Mægler er garant for altid veluddannet assistance i dit boligsalg. Kontakt en af vores medarbejdere.</p>
            </article>

            {assorted.data && assorted.data.map((agent) => <AgentCard key={agent.id} agent={agent} />)}

            <div className="col-span-12 text-center my-10">
                <Link href="/agents" className="navy-background-white-text center text-bold p-4" >Se alle mæglere</Link>
            </div>
        </>);
}
