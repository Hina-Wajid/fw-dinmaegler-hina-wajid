import Image from "next/image";
import {
    IconHome,
    IconHomeWithHand,
    IconMapsFlag,
    IconProperty,
    IconCustomerWithHand
} from "@/components/layout/icons"


const serviceCards = [
    {
        icon: <IconProperty />,
        title: "Bestil et salgstjek",
        description:
            "Med et Din Mægler Salgstjek bliver du opdateret på værdien af din bolig.",
    },
    {
        icon: <IconMapsFlag />,
        title: "74 butikker",
        description:
            "Hos Din Mægler er din bolig til salg i alle vores 74 butikker, som er fordelt rundt om i Danmark.",
    },
    {
        icon: <  IconCustomerWithHand />,
        title: "Tilmeld køberkartotek",
        description:
            "Når du er tilmeldt vores køberkartotek, bliver du kontaktet inden en ny bolig bliver annonceret.",
    },
];
{/* delete this later */ }

export default function InfoBox() {
    return (
        <div className="col-span-12 mx-auto w-[calc(100%-2rem)] max-w-[720px] py-8">
            <div className="grid items-center gap-10 md:grid-cols-[300px_minmax(0,1fr)] md:gap-[55px]">
                <div className="mx-auto w-full max-w-[300px] md:mx-0">
                    <Image
                        src="/image.png"
                        alt="Familie hjemme i stuen"
                        width={477}
                        height={504}
                        sizes="(max-width: 767px) 100vw, 300px"
                        className="block h-auto w-full"
                    />
                </div>

                <div className="navy-text-color">
                    <h2 className="text-2xl font-bold leading-tight">
                        Vi har fulgt danskerne hjem
                        <br />i snart 4 årtier
                    </h2>
                    <h3 className="mt-5 text-base font-semibold">
                        Det synes vi siger noget om os!
                    </h3>
                    <p className="mt-2 text-xs leading-[1.65] text-[#333]">
                        It is a long established fact that a reader will be distracted by the
                        readable content of a page when looking at its layout. The point of
                        using Lorem Ipsum is that it has normal distribution.
                    </p>
                    <p className="mt-3 text-xs leading-[1.65] text-[#333]">
                        It is a long established fact that a reader will be distracted by the
                        readable content of a page when looking at its layout.
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6">
                        <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#eef6fd] text-[#162a41]">
                                <IconHomeWithHand />
                            </span>
                            <span>
                                <strong className="block text-base font-semibold text-[#333]">
                                    4829
                                </strong>
                                <span className="text-xs text-[#333]">boliger solgt</span>
                            </span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#eef6fd] text-[#162a41]">
                                <IconHome />
                            </span>
                            <span>
                                <strong className="block text-base font-semibold text-[#333]">
                                    158
                                </strong>
                                <span className="text-xs text-[#333]">boliger til salg</span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-10 border-t border-slate-200 pt-8">
                <div className="grid gap-7 md:grid-cols-3 md:gap-10">
                    {serviceCards.map((card) => (
                        <article key={card.title} className="flex items-start gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#eef6fd] text-[#162a41]">
                                {card.icon}
                            </span>
                            <div>
                                <h3 className="text-sm font-semibold text-[#333]">
                                    {card.title}
                                </h3>
                                <p className="mt-2 text-xs leading-[1.65] text-[#333]">
                                    {card.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
