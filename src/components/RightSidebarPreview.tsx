import { useEffect, useState } from "react";

import{useEffect, useState} from "react";

import {
  Eye,
  Circle,
  Hammer,
  Heart,
  Star,
  ArrowUpRight,
  Award,
  Sun,
  Flower2,
  Archive,
  Wallet,
  ChevronRight,
} from "lucide-react";


interface ProductPreviewItem {
  id: string | number;
  image?: string;
}

function RightSidebarPreview() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [isClicked, setIsClicked] = useState<boolean>(false);

  useEffect(() => {
    const fetchImage = async () => {
      setIsLoading(true);
      const response = await fetch(
        "https://6b1072afc997849d0c51cb87.mockapi.io/products",
        { method: "GET" }
      );
      const data: ProductPreviewItem[] = await response.json();
      setImageUrl(data[0]?.image ?? "");
      setIsLoading(false);
    };
    fetchImage();
  }, []);

  if (isLoading) {
    return (
      <aside className="w-full xl:w-2/5 min-w-0 p-6 sm:p-8 flex items-center justify-center bg-white/50 rounded-xl">
        <p className="text-lg sm:text-2xl font-bold text-darkText">Loading...</p>
      </aside>
    );
  }

  return (
    <aside className="w-full xl:w-2/5 min-w-0 flex flex-col gap-5 xl:sticky xl:top-20">
   
      <div className="flex flex-col justify-center w-full min-w-0 bg-white/50 rounded-xl shadow-md p-4 sm:p-6">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center min-w-0">
            <Eye className="w-4 h-4 mr-2 shrink-0 text-darkText" />
            <span className="text-xs font-semibold truncate">
              LIVE PATRON PREVIEW
            </span>
          </div>

          <div className="text-xs flex items-center shrink-0">
            <Circle className="fill-current text-primary w-2 h-2 mr-1.5 shrink-0 animate-pulse" />
            <span>Dynamic Card</span>
          </div>
        </div>

      
        <div className="group mt-3 rounded-xl overflow-hidden transition-shadow duration-500 hover:shadow-md">
          <div className="relative overflow-hidden">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt="Clay jug preview"
                className="rounded-t-xl aspect-[4/3] sm:aspect-auto object-cover w-full transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="rounded-t-xl aspect-[4/3] w-full bg-greish/60" />
            )}

            <span className="text-[11px] sm:text-xs text-darkText font-semibold bg-neutral py-1 px-2.5 rounded-full flex items-center absolute top-3 left-3">
              <Hammer className="w-3 h-3 mr-1 shrink-0" />
              <span>Hand-thrown</span>

function RightSidebarPreview() {
  const [isloading,setIsLoding]=useState<boolean>(false);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [imageUrl,setImageUrl]=useState<string>("");
  const [isClicked, setIsClicked]=useState<boolean>(false);
  useEffect(()=>{
    const fetchImage= async ()=>{
      setIsLoding(true);
      const response=await fetch("https://6b1072afc997849d0c51cb87.mockapi.io/products",{method:"GET"});
      const data=await response.json();
      setImageUrl(data[0]?.image);
      setIsLoding(false);
    }
    fetchImage();
  },[])

  if(isloading){
    return(
      <div className="p-8 flex items-center justify-center">
      <p className="text-2xl font-bold">Loading...</p>
      </div>
    )
  }
  return (
    <div className="w-2/5 min-w-0 flex flex-col gap-5 sticky top-20">
      {/* Live Patron Preview Card */}
      <div className="flex flex-col justify-center w-full bg-white/50 rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Eye className="self-center w-4 h-4 mr-2 shrink-0" />
            <div className="text-xs font-semibold">LIVE PATRON PREVIEW</div>
          </div>

          <div className="text-xs flex items-center">
            <Circle
              className="self-center fill-current text-primary font-bold w-2 h-2 mr-1 shrink-0 animate-pulse"
            />
            Dynamic Card
          </div>
        </div>

        {/* Clay jug pic */}
        <div className="group mt-3 rounded-xl overflow-hidden transition-shadow duration-500 hover:shadow-md">
          <div className="relative flex justify-between overflow-hidden">
            <img
              src={imageUrl}
              alt="clay jug"
              className="rounded-t-xl object-cover w-full transition-transform duration-500 group-hover:scale-110"
            />
            <span className="text-xs text-darkText font-semibold bg-neutral py-0.5 px-2 rounded-full flex items-center absolute top-3 left-2">
              <Hammer className="self-center w-3 h-3 mr-1 shrink-0" />
              Hand-thrown

            </span>

            <button
              type="button"
              aria-label="Favorite"

              className="absolute bg-neutral rounded-full top-3 right-3 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center cursor-pointer shadow-sm"
              onClick={() => setIsFavorite((prev) => !prev)}
            >
              <Heart
                className={`w-4 h-4 shrink-0 transition-colors ${
                  isFavorite
                    ? "fill-red-600 text-red-600"
                    : "text-darkText hover:text-red-700"
                }`}
              />
            </button>
          </div>

    
          <div className="bg-greish/70 rounded-b-xl p-3.5 sm:p-4 transition duration-500 group-hover:shadow-md">
            <div className="flex flex-wrap justify-between items-center gap-1.5 mt-1">
              <span className="text-xs text-darkText">
                Sofia Ramos • Oaxaca, MX
              </span>

              <div className="flex items-center shrink-0">
                <Star className="w-2.5 h-2.5 mr-1 fill-current shrink-0" />

              className="absolute bg-neutral rounded-full top-3 right-2 w-7 h-7 flex items-center justify-center cursor-pointer"
              onClick={() => setIsFavorite((prev) => !prev)}
            >
              <Heart className={`w-4 h-4 font-semibold shrink-0 transition-colors ${
             isFavorite
             ? "fill-red-600 text-red-600"
             : "text-darkText hover:text-red-700"
    }`}
               />
            </button>
          </div>

          {/* Box under the jug pic */}
          <div className="bg-greish/70 rounded-b-xl p-3 transition duration-500 group-hover:shadow-md">
            <div className="flex justify-between mt-2">
              <div className="text-xs">Sofia Ramos • Oaxaca, MX</div>

              <div className="flex items-center">
                <Star className="self-center w-2.5 h-2.5 mr-1 fill-current shrink-0" />

                <span className="text-xs font-semibold">5.0</span>
                <span className="text-xs font-semibold ml-1 text-primary/60">
                  (New)
                </span>
              </div>
            </div>


            <h2 className="mt-2 text-darkText text-xl sm:text-2xl font-semibold font-header leading-snug">
              Hand-Thrown Ribbed Terracotta Pitcher
            </h2>

            <p className="mt-2 mb-3 text-xs sm:text-sm text-darkText leading-relaxed">
              Rustic earthenware fired with high-mineral Oaxaca red clay and
              wild pine needle smoke.
            </p>

            <hr className="border-primary/10" />

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-header text-2xl sm:text-3xl text-darkText">
                $95.00
              </span>
              <span className="text-[11px] sm:text-xs text-darkText font-semibold bg-neutral py-1 px-2.5 rounded-full whitespace-nowrap">
                Kiln Batch • 12 left
              </span>

            <div className="mt-2 text-darkText text-2xl font-semibold font-header">
              Hand-Thrown Ribbed Terracotta Pitcher
            </div>

            <div className="mt-2 mb-3 text-sm">
              Rustic earthenware fired with high-mineral Oaxaca red clay and
              wild pine needle smoke.
            </div>
            <hr className="border-primary/10" />

            <div className="mt-2 flex items-center">
              <span className="font-header text-3xl">$95.00</span>
              <div className="ml-auto text-xs text-darkText font-semibold bg-neutral py-1 px-2 rounded-full">
                Kiln Batch • 12 left
              </div>

            </div>

            <div className="text-xs mt-1 text-primary/70">
              Includes Fair-Trade Tax
            </div>
          </div>
        </div>


   
        <div
          id="view-text"
          className="flex items-center justify-center mt-3.5 text-center"
        >
          <span id="view" className="text-xs font-semibold cursor-pointer">
            View full patron detail page simulation
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 shrink-0" />
        </div>
      </div>

   
      <div className="bg-greish/70 flex flex-col rounded-xl p-4 sm:p-5 gap-3 min-w-0">
        <div className="text-lg sm:text-xl flex items-center font-header text-darkText/80 font-semibold">
          <Award className="w-4 h-4 mr-2 shrink-0" />
          <span>Artisan Guild Standards</span>
        </div>

        <div className="flex items-start gap-2">
          <Sun className="text-darkText/80 mt-0.5 w-4 h-4 shrink-0" />
          <p className="text-xs sm:text-sm text-darkText/80 leading-relaxed">
            <span className="font-semibold">Natural Daylight: </span>
            Avoid harsh overhead studio flashes. North-facing morning light
            captures tactile clay grain best.
          </p>
        </div>

        <div className="flex items-start gap-2">
          <Flower2 className="text-darkText/80 mt-0.5 w-4 h-4 shrink-0" />
          <p className="text-xs sm:text-sm text-darkText/80 leading-relaxed">
            <span className="font-semibold">Describe the Provenance: </span>
            Collectors invest in the maker&apos;s story. Share where the
            minerals, glazes, and inspiration were gathered.
          </p>
        </div>

        <div className="flex items-start gap-2">
          <Archive className="text-darkText/80 mt-0.5 w-4 h-4 shrink-0" />
          <p className="text-xs sm:text-sm text-darkText/80 leading-relaxed">
            <span className="font-semibold">Plastic-Free Commitment: </span>
            All Craftique shipments must use shredded kraft paper, corrugated
            cardboard, or natural cotton binds.
          </p>
        </div>

      
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-1 bg-greish rounded-lg w-full p-3.5 min-w-0">
          <div className="flex flex-col min-w-0">
            <span className="text-xs text-darkText font-semibold">
              Need studio packaging tape?
            </span>
            <span className="text-xs text-darkText/60 mt-0.5 leading-relaxed">
              Request free branded biodegradable gummed tape.
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsClicked((prev) => !prev)}
            className="w-full sm:w-auto bg-neutral text-darkText text-xs font-semibold rounded-full px-3.5 py-2 shadow-sm hover:bg-greish/80 transition whitespace-nowrap cursor-pointer shrink-0"
          >
            {isClicked ? "Requested!" : "Claim Supplies"}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 bg-greish/50 p-3.5 rounded-xl min-w-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex items-center justify-center bg-greish rounded-full w-8 h-8 shrink-0">
            <Wallet className="text-darkText/80 w-4 h-4 shrink-0" />
          </span>

          <div className="flex flex-col min-w-0">
            <span className="text-darkText text-xs font-semibold truncate">
              Bi-Weekly Atelier Dispatch Payout
            </span>
            <span className="text-xs mt-0.5 text-darkText/80">
              Next deposit: Friday, Nov 14 ($1,420.00)
            </span>
          </div>

        {/* Link */}
        <div id="view-text" className="flex items-center mt-3 m-auto">
          <div id="view" className="text-xs font-semibold cursor-pointer">
            View full patron detail page simulation
          </div>
          <ArrowUpRight className="self-center w-3 h-3 ml-2 shrink-0" />
        </div>
      </div>

      {/* Artisan Guild Standards */}
      <div className="bg-greish/70 flex flex-col relative rounded-xl pb-4">
        <span className="text-xl flex items-center font-header m-4 text-darkText/80 font-semibold">
          <Award className="self-center w-4 h-4 mr-2 shrink-0" />
          Artisan Guild Standards
        </span>

        <span className="flex mx-4">
          <Sun className="self-start text-darkText/80 mr-1.5 mt-1 w-4 h-4 shrink-0" />
          <div>
            <span className="text-sm font-semibold text-darkText/80">
              Natural Daylight:{" "}
            </span>
            <span className="text-sm text-darkText/80">
              Avoid harsh overhead studio flashes. North-facing morning light
              captures tactile clay grain best.
            </span>
          </div>
        </span>

        <span className="flex mx-4 mt-2">
          <Flower2 className="self-start text-darkText/80 mr-1.5 mt-1 w-4 h-4 shrink-0" />
          <div>
            <span className="text-sm font-semibold text-darkText/80">
              Describe the Provenance:{" "}
            </span>
            <span className="text-sm text-darkText/80">
              Collectors invest in the maker&apos;s story. Share where the
              minerals, glazes, and inspiration were gathered.
            </span>
          </div>
        </span>

        <span className="flex mx-4 mt-2">
          <Archive className="self-start text-darkText/80 mr-1.5 mt-1 w-4 h-4 shrink-0" />
          <div>
            <span className="text-sm font-semibold text-darkText/80">
              Plastic-Free Commitment:{" "}
            </span>
            <span className="text-sm text-darkText/80">
              All Craftique shipments must use shredded kraft paper, corrugated
              cardboard, or natural cotton binds.
            </span>
          </div>
        </span>

        <div className="flex justify-center">
          <div className="flex justify-between items-center gap-2 m-4 bg-greish rounded-lg w-[85%] p-3">
            <div className="flex flex-col">
              <span className="text-xs text-darkText font-semibold">
                Need studio packaging tape?
              </span>
              <span className="text-xs text-darkText/60">
                Request free branded biodegradable gummed tape.
              </span>
            </div>

            <button
              type="button"
              onClick={()=>setIsClicked(!isClicked)}
              className="bg-neutral text-darkText text-xs font-semibold rounded-full px-3 py-1.5 shadow-sm hover:bg-greish/80 transition whitespace-nowrap cursor-pointer"
            >
              {isClicked?<span>requested!</span>:<span>Claim Supplies</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Payout Card */}
      <div className="flex items-center justify-between bg-greish/50 p-3 rounded-xl overflow-hidden">
        <span className="flex items-center justify-center bg-greish rounded-full m-2 w-8 h-8 shrink-0">
          <Wallet className="text-darkText/80 w-4 h-4 shrink-0" />
        </span>

        <div className="flex flex-col">
          <span className="text-darkText text-xs font-semibold whitespace-nowrap">
            Bi-Weekly Atelier Dispatch Payout
          </span>
          <span className="text-xs mt-1 whitespace-nowrap">
            Next deposit: Friday, Nov 14 ($1,420.00)
          </span>

        </div>

        <ChevronRight className="text-darkText/70 w-4 h-4 shrink-0" />
      </div>

    </aside>
  );
}

export default RightSidebarPreview;

    </div>
  );
}

export default RightSidebarPreview;

