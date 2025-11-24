import About3 from "../Components/About/About3";
import BreadCumb from "../Components/Common/BreadCumb";
import Cta from "../Components/Cta/Cta";
import AdvantagesSection from "../Components/exibition/AdvantagesSection";
import Section1 from "../Components/exibition/section1";
import ShopFeatures from "../Components/exibition/ShopFeatures";
import ShopLayout from "../Components/exibition/ShopLayout";
import StatsSection from "../Components/exibition/StatsSection";
import Feature3 from "../Components/Feature/Feature3";
import Team from "../Components/Team/Team";

const ExibitionPage = () => {
    return (
        <div className="">
          <BreadCumb
                bgImg="/assets/images/resource/inner-bg.jpg"
                subTitle="About Us"
                title="Working together leads to <br>Amazing Outcomes."
                content="Ullamcorper risus ultrices risus lorem. Mollis libero in pellentesque Vulputate ut aliquam, consectetur turpis"
            ></BreadCumb>
            <Section1/>
            <StatsSection/>
            <AdvantagesSection/>
            <ShopFeatures/>
            <ShopLayout/>

        </div>
    );
};

export default ExibitionPage;