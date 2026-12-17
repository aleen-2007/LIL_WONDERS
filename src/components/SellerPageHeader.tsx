
import { BadgeCheck, Eye, Download, Plus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SellerPageHeader = () => {
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState<string>("moon");

  return (
    <header className="w-full min-w-0 px-4 sm:px-6 pt-4 sm:pt-5">
      <div className="flex flex-col w-full min-w-0">
     
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="inline-flex items-center text-darkText/70 bg-pink px-2.5 py-1 rounded-xl shrink-0">
            <BadgeCheck className="h-4 w-4 mr-1 shrink-0" />
            <span className="text-xs font-semibold whitespace-nowrap">
              Guild Member #14 • Oaxaca
            </span>
          </span>

          <span className="bg-greish px-2.5 py-1 rounded-xl text-darkText/70 text-xs font-semibold whitespace-nowrap">
            Verified Master Potter
          </span>

          <span className="text-darkText/70 text-xs font-semibold whitespace-nowrap">
            • Wood-fired Kiln No. 3 Active
          </span>
        </div>

        
        <h1 className="mt-4 font-header text-2xl sm:text-3xl lg:text-4xl text-darkText leading-tight">
          Welcome back,
        </h1>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mt-2.5 w-full min-w-0">
          <p className="text-xs sm:text-sm text-darkText/80 font-semibold leading-relaxed max-w-2xl">
            Your Oaxaca atelier dispatched 14 parcels this week. Kiln cycle #88
            settles tomorrow morning at 08:30 AM.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
          
            <div className="flex items-center gap-1.5 bg-greish/60 p-1 rounded-2xl sm:rounded-full text-xs font-semibold shrink-0">
              <button
                type="button"
                id="moon"
                onClick={() => setIsActive("moon")}
                className={`flex flex-col items-center justify-center px-3.5 sm:px-4 py-1.5 rounded-xl sm:rounded-full transition-all duration-200 cursor-pointer leading-tight ${
                  isActive === "moon"
                    ? "bg-neutral text-darkText shadow-2xs"
                    : "text-darkText/75 hover:bg-neutral/50"
                }`}
              >
                <span>Moon</span>
                <span>Cycle</span>
                <span className="text-[10px]">(30d)</span>
              </button>

              <button
                type="button"
                id="year"
                onClick={() => setIsActive("year")}
                className={`flex flex-col items-center justify-center px-3.5 sm:px-4 py-1.5 rounded-xl sm:rounded-full transition-all duration-200 cursor-pointer leading-tight ${
                  isActive === "year"
                    ? "bg-neutral text-darkText shadow-2xs"
                    : "text-darkText/75 hover:bg-neutral/50"
                }`}
              >
                <span>Year-</span>
                <span>to-Date</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate("/shop")}
              className="inline-flex items-center gap-1.5 bg-greish px-3 py-2 rounded-full cursor-pointer hover:bg-black/10 transition-colors whitespace-nowrap shrink-0"
            >
              <Eye className="h-4 w-4 text-darkText shrink-0" />
              <span className="text-xs font-semibold text-darkText">
                Public Atelier
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                alert(
                  "Ledger Summary: 142 parcels dispatched • Live ledger sync coming soon."
                )
              }
              className="inline-flex items-center gap-1.5 bg-greish px-3 py-2 rounded-full cursor-pointer hover:bg-black/10 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4 text-darkText shrink-0" />
              <span className="text-xs font-semibold text-darkText">
                Ledger
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/add-product")}
              className="inline-flex items-center gap-1.5 bg-primary px-3.5 py-2 rounded-full cursor-pointer hover:bg-amber-900 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4 text-neutral shrink-0" />
              <span className="text-xs font-semibold text-neutral">
                New Creation
              </span>
            </button>
          </div>
        </div>

        <div className="w-full border-t border-black/10 my-5 sm:my-6" />
      </div>
    </header>
  );
};

export default SellerPageHeader;

import { BadgeCheck, Eye, Download, Plus} from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom";
const SellerPageHeader=()=>{
    const navigate = useNavigate();
    const [isActive,setIsActive]=useState<string>("moon");
    return<>
    <div className="flex flex-col justify-center">
        <div className="flex gap-3 ml-4 mt-5">
            <span className="flex items-center text-darkText/70 bg-pink px-2 rounded-xl">
                <BadgeCheck className="h-4 w-4 mr-1"/> 
                <span className="text-xs font-semibold">Guild Member #14 • Oaxaca</span>
            </span>
            <div className="bg-greish px-2 rounded-xl text-darkText/70 text-xs font-semibold">Verified Master Potter </div>
            <span className="text-darkText/70 text-xs font-semibold">• Wood-fired Kiln No. 3 Active </span>
        </div>


        <div className="ml-4 mt-5 font-header text-4xl">Welcome back,</div>

        <div className="flex items-center gap-3 mr-2">

        <div className="text-sm text-darkText/80 ml-4 mt-2 font-semibold flex-1">Your Oaxaca atelier dispatched 14 parcels this week. Kiln cycle #88 settles tomorrow morning at 08:30 AM. </div>
        <div className="flex gap-4 bg-greish/60 py-1 px-2 rounded-full text-xs font-semibold whitespace-break-spaces">
                <button 
                id="moon"
                onClick={()=>setIsActive("moon")}
                className={`flex flex-col px-6 py-1 rounded-full transition-all duration-200 
                    ${isActive==="moon"?" bg-neutral"
                        :"bg-greish hover:bg-neutral/50"
                    }`}
                 >
                    <span>Moon</span>
                    <span>Cycle</span>
                    <span>(30d)</span>
                </button>
                <button
                id="year"
                 onClick={()=>setIsActive("year")}
                className={`flex flex-col cursor-pointer px-4 mt-1 pt-1 rounded-full transition-all duration-200 ${
                isActive==="year"
                ? "bg-neutral"
                : "bg-greish hover:bg-neutral/50"
                 }`}
                >
                    <span className="mt-1">Year-</span>
                    <span>to-Date</span>
                </button>
        </div>

        <button 
        onClick={() => navigate("/shop")}
        className="flex gap-1 bg-greish px-2 py-2 rounded-full h-8 items-center cursor-pointer hover:bg-black/10 transition-colors">
            <Eye className="h-4 w-4"/>
            <span className="text-xs font-semibold">Public Atelier</span>
        </button>

        <button
        onClick={() =>
        alert("Ledger Summary: 142 parcels dispatched • Live ledger sync coming soon.")}
        className="flex bg-greish px-2 py-2 rounded-full items-center cursor-pointer hover:bg-black/10 transition-colors">
            <Download className="h-4 w-4 mr-1"/>
            <span className="text-xs font-semibold">Ledger</span>
        </button>

        <div className="flex bg-primary px-2 py-2 rounded-full cursor-pointer hover:bg-amber-900 transition-colors"
        onClick={() => navigate("/add-product")}
        >
        <Plus className="h-4 w-4 mr-1 text-neutral"/>
        <span className="text-xs font-semibold text-neutral">New Creation</span>
        </div>

        </div>

        <div className="w-full border-t border-black/8 my-6"></div>

    </div>
    </>
}
export default SellerPageHeader

