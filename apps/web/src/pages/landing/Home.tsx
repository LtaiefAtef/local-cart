import AboutSection from "../../shared/ui/sections/AboutSection";
import AllRightsReserved from "../../shared/ui/sections/AllRightsReserved";
import InfoSection from "../../shared/ui/sections/InfoSection";
import IntroSection from "../../shared/ui/sections/IntroSection";

export default function Home() {
    return (
        <>
            <IntroSection />
            <InfoSection />
            <AboutSection />
            <AllRightsReserved />
        </>
    )
}