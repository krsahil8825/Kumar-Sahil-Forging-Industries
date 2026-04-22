import HomeCategories from "./HomeCategories";
import HomeHero from "./HomeHero";
import HomeInfrastructure from "./HomeInfrastructure";
import HomeTrustBadges from "./HomeTrustBadges";

export default function Home() {
    return (
        <div className="flex flex-col">
            <HomeHero />
            <HomeTrustBadges />
            <HomeCategories />
            <HomeInfrastructure />
        </div>
    );
}
