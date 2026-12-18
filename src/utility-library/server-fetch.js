import { log } from "console";

// Base URL shared by every API request made through this helper.
const API_BASE_URL = "https://dinmaegler.up.railway.app";



export default async function serverFetch({ endpoint, method = "GET", body = undefined, authorization = undefined }) {

    //fetch(url, options/payload object )
    const endpointToFetch = API_BASE_URL + endpoint;


    // Send a request to the API endpoint using the requested HTTP method.
    const response = await fetch(endpointToFetch, {
        method,
        ...(method === "POST" && {
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        }),
        ...((method === "POST" && authorization) && {

            headers: {
                "Content-Type": "application/json",
                authorization,
            },
            body: JSON.stringify(body)
        }),

        ...((method === "DELETE" && authorization) && {
            headers: {
                authorization
            }
        })

    });

    console.log(response);
    if (!response.ok) {
        throw new Error("API_RESPONSE_NOT_OK");
    }


    // Only parse the response body as JSON when the server declares JSON content.

    const contentType = response.headers.get("content-type");

    if (contentType && contentType.includes("application/json")) {
        return await response.json();
    }
    if (contentType && contentType.includes("text/plain")) {
        return await response.text();
    }
    //if there is no body in response object. 
    return true;  //we can use it to give confirmation animal is deleted

}
