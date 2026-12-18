//checkpoint - here only checking if cookie named token exsist on url given in config matcher array.
//created proxy.js  cookie check to access admin page through login only. otherwise redirect to login page.
import { NextResponse } from "next/server"

export function proxy(request) {
    if (!request.cookies.has("token")) {
        //if false then redirect to another site, fra min favourites til login..
        return NextResponse.redirect(new URL('/login', request.url));
    }

}
//hvilken sider proxy skal gæld for ..
export const config = {
    matcher: ["/favourites:path*"]
}

//what are the scenerios that can use proxy.
//agar cookie har to agay jaon warna wapas redirect kar doo
// matcher mein :path* means also other sites under admin 