
import { Circle, Leaf } from "lucide-react";
import { useState, useEffect } from "react";

interface GuildMemberImage {
  id: string;
  avatar?: string;
}

const StudioSidePanel = () => {
  const [imgs, setImgs] = useState<GuildMemberImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    setIsLoading(true);
    const fetchImg = async () => {
      const response = await fetch(
        "https://6b1aaf1e9db001fe3a89cf4a.mockapi.io/guildMembers",
        { method: "GET" }
      );
      const data: GuildMemberImage[] = await response.json();
      setImgs(data);
      setIsLoading(false);
    };
    fetchImg();
  }, []);

  if (isLoading) {
    return (
      <div className="w-full p-6 sm:p-8 min-h-[25vh] flex items-center justify-center">
        <p className="text-lg sm:text-2xl font-bold text-darkText">Loading...</p>
      </div>
    );
  }

  return (
    <aside className="flex flex-col gap-3 sm:gap-4 w-full min-w-0">
    
      <div className="bg-white/70 p-4 sm:p-5 rounded-xl flex flex-col w-full min-w-0 border border-black/5">
        <div className="flex items-center justify-between gap-2">
          <span className="uppercase text-xs font-semibold text-darkText/60">
            Kiln Firing Log
          </span>
          <div className="flex items-center gap-1 shrink-0">
            <Circle className="fill-current text-primary w-2 h-2 shrink-0 animate-pulse" />
            <span className="text-xs text-primary font-semibold whitespace-nowrap">
              Firing #88
            </span>
          </div>
        </div>

        <div className="relative mt-2.5 w-full min-w-0 overflow-hidden rounded-xl">
          {imgs[4]?.avatar ? (
            <img
              className="h-44 sm:h-52 object-cover w-full rounded-xl"
              src={imgs[4].avatar}
              alt="San Bartolo Kiln Batch #88"
            />
          ) : (
            <div className="h-44 sm:h-52 w-full rounded-xl bg-greish/60" />
          )}

          <span className="text-xs bg-neutral text-primary font-semibold px-2 py-1 rounded-md absolute bottom-2 left-2 whitespace-nowrap">
            Temp: 1,180°C
          </span>
          <span className="text-xs bg-primary text-white font-semibold px-2 py-1 rounded-md absolute bottom-2 right-2 whitespace-nowrap">
            Cooling Cycle
          </span>
        </div>

        <div className="mt-3 flex flex-col min-w-0">
          <h2 className="font-header text-lg sm:text-xl font-semibold text-darkText leading-snug">
            San Bartolo Kiln Batch #88
          </h2>
          <p className="text-xs font-semibold text-darkText/80 mt-2 leading-relaxed">
            18 Barro Negro amphoras &amp; 14 slipware mezcal copitas cooling
            slowly to prevent thermal shock.
          </p>

          <div className="border-t border-black/15 my-3" />

          <div className="flex flex-wrap justify-between items-center gap-2 text-xs font-semibold text-darkText/70">
            <span>Ready for Packing:</span>
            <span className="whitespace-nowrap">Tomorrow, 08:30 AM</span>
          </div>
        </div>
      </div>

     
      <div className="flex flex-col bg-black/5 p-4 sm:p-5 rounded-xl items-center text-center w-full min-w-0">
        <div className="flex items-center justify-center gap-1.5">
          <Leaf className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
          <span className="text-xs sm:text-sm font-semibold text-darkText">
            Sustainable Packing Replenished
          </span>
        </div>

        <p className="text-xs text-darkText/70 mt-2 font-semibold leading-relaxed max-w-sm">
          Your guild-certified recycled agave pulp cushions and wildflower seed
          thank-you inserts have arrived at the studio depot.
        </p>
      </div>
    </aside>
  );
};

import { Circle, Leaf} from "lucide-react";
import { useState, useEffect } from "react";
const StudioSidePanel=()=>{
    const [imgs,setImgs]=useState<any[]>([]);
    const [isLoading,setIsLoading]=useState<boolean>(false);
    useEffect(()=>{
        setIsLoading(true);
        const fetchImg= async ()=>{
            const response=await fetch("https://6b1aaf1e9db001fe3a89cf4a.mockapi.io/guildMembers",{method:"GET"});
            const data=await response.json();
            setImgs(data);
            setIsLoading(false);
        }
        fetchImg();
    },[])

    if(isLoading){
    return(
      <div className="p-8 flex items-center justify-center">
      <p className="text-2xl font-bold">Loading...</p>
      </div>
    )
  }
    return(
    <div className="flex flex-col">

        <div className="bg-white/70 p-4 rounded-xl ml-2 flex flex-col">
        <div className="flex justify-between">
            <span className="uppercase text-xs font-semibold text-darkText/60">Kiln Firing Log</span>
            <div className="flex gap-1">
            <Circle
              className="self-center fill-current text-primary font-bold w-2 h-2 mr-1 shrink-0 animate-pulse"
            />
            <span className="text-xs text-primary font-semibold">Firing #88 </span>
            </div>
        </div>

        <div className="relative">
            <img className="h-50 object-cover mt-2 w-full rounded-xl" src={imgs[4]?.avatar}/>
            <span className="absolute text-xs bg-neutral text-primary font-semibold p-1 rounded-md bottom-2 left-2">Temp: 1,180°C</span>
            <span className="absolute text-xs bg-primary text-white font-semibold p-1 rounded-md bottom-2 right-2">Cooling Cycle</span>
        </div>

        <div className="mt-3 flex flex-col"> 
            <span className="font-header text-xl">San Bartolo Kiln Batch #88</span>
            <span className="text-xs font-semibold mt-2">18 Barro Negro amphoras & 14 slipware mezcal copitas cooling slowly to prevent thermal shock. </span>
            <div className="border-t border-black/15 my-3"></div>
            <div className="flex justify-between text-xs font-semibold text-darkText/70 mb-2">
                <span>Ready for Packing:</span>
                <span>Tomorrow, 08:30 AM</span>
            </div>
        </div>
        </div>

        <div className="flex flex-col mt-3 bg-black/5 p-5 rounded-xl items-center justify-center">
            <div className="flex items-center">
                <Leaf className="h-5 w-5 mr-1"/>
                <span className="text-sm font-semibold">Sustainable Packing Replenished</span>
            </div>

             <div className="flex flex-col text-xs text-darkText/70 mt-2 font-semibold">
                    <span>Your guild-certified recycled agave pulp </span>
                    <span>cushions and wildflower seed thank-you </span>
                    <span>inserts have arrived at the studio depot. </span>
                </div>
        </div>

    </div>
    );
}


export default StudioSidePanel;