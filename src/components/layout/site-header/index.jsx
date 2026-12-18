import { Suspense } from "react";
import AuthLinks from "../../ui/auth-links";
import BrugerAuthLinks from "@/components/ui/bruger-auth-links"
import DivBgNavyTextWhite from "@/components/ui/div-navybg-whitetext";
import SectionGrid from "@/components/ui/section-grid";

import Image from "next/image";
import Link from "next/link";
import { IconPaperPlane, IconCallPhone } from "../icons";


export default async function SiteHeader() {

    return (
        <header>
            <DivBgNavyTextWhite >
                <section className="max-w-7xl mx-auto grid grid-cols-12 gap-4 py-1.5">
                    <div className="col-span-4 flex gap-4 align-bottom">
                        <div className="flex gap-2">
                            <IconPaperPlane />
                            <p className="text-lg font-normal"><a href="mailto:4000@dinmaegler.com">4000@dinmaegler.com</a></p>
                        </div>
                        <div className="flex gap-2">
                            <IconCallPhone />
                            <p className="text-lg font-normal"><a href="tel:+4570704000">+45 7070 4000</a></p>
                        </div>
                    </div>
                    <div className="col-span-8 flex justify-end self-center">
                        <Suspense fallback={<div className="w-20" />}>
                            <AuthLinks />
                        </Suspense>

                    </div>

                </section>
            </DivBgNavyTextWhite>

            <SectionGrid>
                <div className="col-span-4 flex gap-7 align-bottom">
                    <Link href="/">
                        <div className=" relative">
                            <Image src="/path213.svg" width="38" height="24" alt="logo" />
                            <Image className="absolute left-5 z-10 top-2.5" src="/path215.svg" width="38" height="500" alt="logo" />
                        </div></Link>

                    <h1 className="self-end text-2xl font-medium uppercase"><Link href="/">
                        Din maegler</Link></h1>

                </div>


                <nav className="col-span-8 flex justify-end self-center">
                    <ul className="flex gap-4 font-normal">
                        <li>
                            <Link href="/home-list">Boliger til salg</Link>
                        </li>
                        <li>
                            <Link href="/agents">Mæglere</Link>
                        </li>
                        <li>
                            <Link href="/favourites">Mine favoritter</Link>
                        </li>
                        <Suspense fallback={<div className="w-20" />}>
                            <BrugerAuthLinks />
                        </Suspense>
                        <li>
                            <Link href="#">Kontakt os</Link>
                        </li>
                    </ul>
                </nav>
            </SectionGrid>
        </header >
    );
}