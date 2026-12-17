import SellerPageHeader from "../components/SellerPageHeader";
import SellerStatsCards from "../components/SellerStatsCards";
import RevenueBatchChart from "../components/RevenueBatchChart";
import StudioSidePanel from "../components/StudioSidePanel.tsx";

import RecentOrders from "../components/RecentOrders";
import TopCreations from "../components/TopCreations";

const SellerDashboard = () => {
  return (
    <main className="w-full min-w-0 px-3 sm:px-6 lg:px-10 md:pl-64 pt-16 sm:pt-20 pb-8">
      <div className="flex flex-col w-full min-w-0">
        <SellerPageHeader />
        <SellerStatsCards />

       
        <div className="flex flex-col xl:flex-row items-stretch gap-5 sm:gap-6 mt-6 px-4 sm:px-6 w-full min-w-0">
          <div className="w-full xl:flex-1 min-w-0">
            <RevenueBatchChart />
          </div>

          <div className="w-full xl:w-[35%] xl:shrink-0 min-w-0">
            <StudioSidePanel />
          </div>
        </div>

        <RecentOrders />
        <TopCreations />
      </div>
    </main>
  );
};

import RecentOrders from "../components/RecentOrders.tsx";
import TopCreations from "../components/TopCreations.tsx";
const SellerDashboard=()=>{
    return<>
    <div className="mt-16 ml-67 pb-5">
    <SellerPageHeader/>
    <SellerStatsCards/>
    <div className="flex items-stretch h-full gap-6 mt-6">
   <div className="flex-1 min-w-0">
          <RevenueBatchChart />
    </div>
    <div className="w-[35%] shrink-0">
          <StudioSidePanel />
        </div>
    </div>
    <RecentOrders/>
    <TopCreations/>
    </div>
    </>
}


export default SellerDashboard;