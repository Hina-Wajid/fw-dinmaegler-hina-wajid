import { getAllAgents } from "@/data-access-layer/agents";
import SectionGrid from "@/components/ui/section-grid";
import AgentCard from "../../components/ui/agentcard"
import MaskedBanner from "../../components/ui/masked-banner";

export default async function AgentList() {
    const allAgents = await getAllAgents('/agents');
    return (
        <>
            <MaskedBanner >
                <h2 className="text-white text-4xl">Medarbejdere i Roskilde</h2>
            </MaskedBanner>
            <SectionGrid>
                {
                    allAgents.data && allAgents.data.map((agent) =>

                        <AgentCard key={agent.id} agent={agent} />)
                }

            </SectionGrid>
        </>);
}