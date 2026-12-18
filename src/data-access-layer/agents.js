import serverFetch from "../utility-library/server-fetch";

export async function getAllAgents() {
    "use cache";
    try {
        const result = await serverFetch({ endpoint: "/agents" });
        return result;
    }
    catch (error) {
        if (error) {
            return error.message;
        }
    }

}
export async function getAgentsByLimit() {
    "use cache";

    try {
        const result = await serverFetch({ endpoint: "/agents?limit=3&offset=0" });
        return result;
    }
    catch (error) {
        if (error) {
            return error.message;
        }
    }

}