import { AboutHero } from "./AboutHero";
import { AboutLegacy } from "./AboutLegacy";
import { AboutOperations } from "./AboutOperations";
import { AboutExpertise } from "./AboutExpertise";

export default function About() {
    return (
        <div className="flex flex-col">
            <AboutHero />
            <AboutLegacy />
            <AboutOperations />
            <AboutExpertise />
        </div>
    );
}
