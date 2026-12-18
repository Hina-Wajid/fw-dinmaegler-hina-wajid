# Din Mægler – Project Summary & Development Context

I am developing a real estate website called **Din Mægler** using Next.js. 

## 1. Technology Stack

- Next.js 16.5.0 (App Router)
- React
- JavaScript / JSX
- Tailwind CSS
- Zod for validation
- Server Actions
- Cookies for authentication
- Railway API

API base URL:
`https://dinmaegler.up.railway.app`

## 2. Project Pages Overview (to-do-list)

1. Forside (Home page) 
2. Boliger til salg (Properties listing)
3. Boliger til salg – Detaljeside (Property details)
4. Property ki images, floor plan aur map
5. Mine favoritter (Favourite properties)
6. Mæglere (Agents)
7. Mæglere – Detaljeside
8. Kontakt os (Contact)
9. Log ind (Login)
10. Opret bruger (Register)
11. Fejl! (Error page)



## 3.  Already Implemented

Authentication – Login and logout are working.

### Login
- Uses a Server Action.
- Email and password are validated using Zod.
- API endpoint: `POST /auth/login`
- JWT access token is stored in a cookie named `token`.
- Cookie lifetime: 3600 seconds.
- Successful login redirects to `/favourites`.

### Logout

Implemented with a Server Action:
```js
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete("token");
    redirect("/");
}
```

### Cookie Check
There is a utility called `checkcookies.js`.

It checks whether the `token` cookie exists. It does not validate the JWT itself.

### Header
- Header is a Server Component.
- `AuthLinks` is a separate asynchronous Server Component.
- It displays Login or Logout depending on the cookie.
- `AuthLinks` is rendered inside Suspense because `cacheComponents: true` is enabled.
- The Favourites link stays visible in the main navigation, even when logged out.

### Protected Favourites Page
The `/favourites` page checks for the token cookie and redirects logged-out users to `/login`.

Property browsing pages remain public.

## 4. Next.js Configuration

The project uses:
```js
cacheComponents: true,
partialPrefetching: true,
```
Request-specific asynchronous components that read cookies may need Suspense boundaries when using `cacheComponents`.
-reference from error screen from next.js

In order to access image from api , give permission in config

``` js
 images: {
    remotePatterns: [new URL('https://dinmaegler.up.railway.app/file-bucket/**')],
    dangerouslyAllowLocalIP: true,

  },
```


## 5. Existing Server Fetch Utility

File:
`@/utility-library/server-fetch`

Current implementation:
```js
const API_BASE_URL = "https://dinmaegler.up.railway.app";

export default async function serverFetch({
    endpoint,
    method = "GET",
    body = undefined,
    authorization = undefined
}) {
    const endpointToFetch = API_BASE_URL + endpoint;

    const response = await fetch(endpointToFetch, {
        method,
        ...(method === "POST" && {
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        }),
        ...((method === "POST" && authorization) && {
            headers: {
                "Content-Type": "application/json",
                authorization
            },
            body: JSON.stringify(body)
        }),
        ...((method === "DELETE" && authorization) && {
            headers: {
                authorization
            }
        })
    });

    if (!response.ok) {
        throw new Error("API_RESPONSE_NOT_OK");
    }

    const contentType = response.headers.get("content-type");

    if (contentType && contentType.includes("application/json")) {
        return await response.json();
    }

    if (contentType && contentType.includes("text/plain")) {
        return await response.text();
    }

    return true;
}
```

Important:
- POST supports authorization headers.
- DELETE supports authorization headers.
- GET currently does not support authorization.

## 6. Property Listing Components – Already Existing

I have an existing `ArticleCard` component.

It is used in two places:

### A. HomeList
Fetches all homes using:
```js
const allHomes = await getAllHomes('/homes');
```

Then renders:
```jsx
allHomes.data && allHomes.data.map((home) => (
    <ArticleCard key={home.id} home={home} />
))
```

### B. HomeListBlock
Fetches a limited number of homes:
```js
const assorted = await getHomesByLimit();
```

Then renders:
```jsx
assorted.data && assorted.data.map((home) => (
    <ArticleCard key={home.id} home={home} />
))
```
## 9. Current Development Goal
- Favourites
-Expected flow:

1. User opens a property detail page.
2. Heart icon is displayed near the other property icons.
3. User clicks the heart.
4. The application reads the JWT from the `token` cookie through a Server Action.
5. The property ID (`homeId`) is passed to the action.
6. API adds or removes the favourite using the documented endpoint.
7. Heart fill updates according to the favourite status.
- API Documentation – Favourites

These endpoints come from the actual API documentation.

### Get favourites
- Method: GET
- Endpoint: `/favorites`
- Header: `Authorization: Bearer <JWT>`
- Returns the user's favourites list.
- Empty array means no favourites.

### Add favourite
- Method: POST
- Endpoint: `/favorites/add/{homeId}`
- Header: `Authorization: Bearer <JWT>`
- No request body is specified.
- Returns updated favourites list.

### Remove favourite
- Method: DELETE
- Endpoint: `/favorites/remove/{homeId}`
- Header: `Authorization: Bearer <JWT>`
- Returns updated favourites list.

The actual JWT must be read from the `token` cookie. 


