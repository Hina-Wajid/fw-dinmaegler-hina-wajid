import Image from "next/image";
import "@/components/ui/article-card/arcticlecard.css"
import Link from "next/link";

export default function ArticleCard({ home }) {
    const image_url = "https://dinmaegler.up.railway.app/file-bucket" + home.thumbnail.path;
    const bgcolor = home.energylabel;
    let bgcolorspan = "bg-blue-500"
    if (bgcolor === "A") {
        bgcolorspan = "bg-green-700";
    } else if (bgcolor == "B") {
        bgcolorspan = "bg-yellow-400";
    } else if (bgcolor == "C") {
        bgcolorspan = "bg-orange-700"
    } else if (bgcolor == "D") {
        bgcolorspan = "bg-orange-700"
    }

    return (

        <>
            <article className="article_card col-span-6 py-9 ">
                <Link href={`/property-page/${home.slug}`}>
                    <Image src={image_url} width={home.thumbnail.width} className="aspectcard" height={home.thumbnail.height} alt="" />
                    <div className="p-3 " > <h2 className="font-bold">{home.slug}</h2>
                        <p> <span>{home.postalcode} </span>
                            <span className="before:content-['•']" > {home.city} </span>
                        </p>
                        <p> <span className="font-bold  p-1 after:content-['•']"> {home.type}  </span>
                            <span>
                                Ejerudgift:{" "}
                                {new Intl.NumberFormat("da-DK", {
                                    style: "currency",
                                    currency: "DKK",
                                    maximumFractionDigits: 0,
                                }).format(home.cost)}
                            </span>
                        </p>
                    </div>
                    <div className="border-t flex justify-between p-3">
                        <p > <span className={`${bgcolorspan} p-1 text-white`} >{home.energylabel} </span>
                            <span className="px-1">{home.rooms} værelser </span>
                            <span className="before:content-['•']"> {home.livingspace} m<sup>2</sup></span>
                        </p>
                        <p className="justify-end">{new Intl.NumberFormat("da-DK", {
                            style: "currency",
                            currency: "DKK",
                            maximumFractionDigits: 0,
                        })
                            .format(home.price)
                            .replace("kr.", "Kr.")
                            .replace(/^(.+?)\s*Kr\.$/, "Kr. $1")}</p>
                    </div>
                </Link >
            </article >
        </>
    );
}


