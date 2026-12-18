import BannerHero from "@/components/layout/banner-hero"
import SectionGrid from "@/components/ui/section-grid";
import HomeListBlock from "@/components/layout/home-list-block"
import NewsletterForm from "@/components/layout/forms/newsletter-form"
import InfoBox from "@/components/layout/infobox";
import AgentsListBlock from "@/components/layout/agents-list-block";
import ImageWithLayer from "@/components/ui/div-image-with-layer"

export default async function Home() {
  return (
    <>
      <BannerHero />
      <InfoBox />

      <SectionGrid>
        <HomeListBlock />
      </SectionGrid>

      <ImageWithLayer>
        <section className={"py-8"}>
          <div className="max-w-7xl mx-auto grid grid-cols-12 gap-4">
            <div className="col-span-6">
              <p className="text-white text-3xl font-medium">Tilmeld dig vores nyhedsbrev og
                hold dig opdateret på boligmarkedet</p>
            </div>
            <NewsletterForm />
          </div>
        </section >
      </ImageWithLayer >

      <SectionGrid>
        <AgentsListBlock />
      </SectionGrid>

    </>
  );
}
