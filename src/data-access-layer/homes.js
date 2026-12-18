import serverFetch from "../utility-library/server-fetch";

export async function getAllHomes() {
    "use cache";
    try {
        const result = await serverFetch({ endpoint: "/homes" });
        return result;
    }
    catch (error) {
        if (error) {
            return error.message;
        }
    }
}

export async function getHomesByLimit() {
    "use cache";
    try {
        const result = await serverFetch({ endpoint: "/homes?limit=4&offset=3" });
        return result;
    }
    catch (error) {
        if (error) {
            return error.message;
        }
    }

}
export async function getSingleHome(slug) {
    "use cache";
    try {
        const result = await serverFetch({ endpoint: `/homes/${slug}` });
        return result;
    }
    catch (error) {
        if (error) {
            return error.message;
        }
    }

}
