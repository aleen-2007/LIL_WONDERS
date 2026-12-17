import {
  TriangleRight,
  X,
  Plus,
  Leaf,
  Droplet,
  TreeDeciduous,
  Coins,
  Trash,
  Check,
} from "lucide-react";
import { useState } from "react";



const rawMaterials = [
  "Oaxacan Red River Clay",
  "Natural Fallen Oak Ash",
  "Local Iron Earth Wash",
];

function SpecsAndPricingSection({ values, handleChange, onDiscard }: any) {

  const [count, setCount] = useState(12);
  const [materials, setMaterials] = useState([...rawMaterials]);
  const [newMaterial, setNewMaterial] = useState("");
  const [showInput, setShowInput] = useState(false);

  const handleNewMaterial = () => {
    if (!newMaterial.trim()) return;
    setMaterials((prev) => [...prev, newMaterial.trim()]);
    setNewMaterial("");
  };

  const handleDeleteMaterial = (indexToDelete: number) => {
    setMaterials((prev) => prev.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="w-full min-w-0">
      {/* SECTION 03: Specifications & Raw Materials */}
      <section className="flex flex-col w-full min-w-0 bg-white/50 rounded-xl p-4 sm:p-6 mt-5">
        <div className="flex flex-wrap items-center justify-between gap-2 w-full">
          <div className="flex items-center gap-1.5">
            <TriangleRight className="w-4 h-4 text-primary shrink-0" />
            <span
              id="sec3"
              className="text-xs text-darkText/50 font-semibold scroll-mt-32"
            >
              SECTION 03
            </span>
          </div>

          <span className="text-xs text-primary font-semibold bg-greish py-1 px-2.5 rounded-full shrink-0">
            Physical Dimensions
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-semibold font-header text-primary mt-2">
          Specifications &amp; Raw Materials
        </h1>

        <h2 className="text-darkText text-xs sm:text-sm font-semibold mt-3">
          Ethically Harvested Raw Materials
        </h2>
 
        <div className="flex flex-wrap gap-2 mt-2.5 text-darkText">
          {materials.map((mat, index) => (
            <div
              key={`${mat}-${index}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-greish py-1.5 px-3 rounded-full max-w-full"
            >
              <span className="truncate">{mat}</span>
              <button
                type="button"
                aria-label={`Remove ${mat}`}
                className="cursor-pointer shrink-0"
                onClick={() => handleDeleteMaterial(index)}
              >
                <X className="w-3.5 h-3.5 transition hover:text-red-500" />

  const [count,setCount]=useState<number>(12);
  const [materials, setMaterials]=useState<string []>(["Oaxacan Red River Clay","Natural Fallen Oak Ash","Local Iron Earth Wash",]);
  const [newMaterial, setNewMaterial]=useState<string> ("");
  const [showInput, setShowInput] = useState<boolean>(false);
  
  const handleNewMaterial=()=>{
   if(!newMaterial.trim())return; 
   setMaterials([...materials,newMaterial.trim()]);
   setNewMaterial("");
  }
  const handleDeleteMaterial=(indexToDelete:number)=>{
    setMaterials(materials.filter((item,index)=>index !== indexToDelete));
  }
  return (
    <>
      {/* SECTION 03: Specifications & Raw Materials */}
      <div className="flex flex-col w-full bg-white/50 rounded-xl p-6 relative mt-5">
        <div className="flex items-center w-full">
          <TriangleRight className="self-center w-4 h-4 text-primary mr-1" />
          <div id="sec3"className="text-xs text-darkText/50 font-semibold scroll-mt-40">
            SECTION 03
          </div>
          <div className="ml-auto text-xs text-primary font-semibold bg-greish py-1 px-2 rounded-full">
            Physical Dimensions
          </div>
        </div>

        <h1 className="text-2xl font-semibold font-header text-primary">
          Specifications &amp; Raw Materials
        </h1>
        <h3 className="text-darkText text-sm font-semibold mt-3">
          Ethically Harvested Raw Materials
        </h3>

        {/* Material tags */}
        <div className="flex flex-wrap gap-3 mt-2 text-darkText">
          {materials.map((mat,index) => (
            <div
              key={index}
              className="flex items-center text-xs font-semibold bg-greish py-1 px-2 rounded-full"
            >
              {mat}
              <button type="button" className="cursor-pointer" onClick={()=>handleDeleteMaterial(index)}>
                <X className="self-center w-3 h-3 ml-1 transition hover:text-red-500" />

              </button>
            </div>
          ))}
        </div>



        <div className="mt-3 flex flex-col gap-2">
          {showInput && (
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={newMaterial}
                onChange={(e) => setNewMaterial(e.target.value)}
                placeholder="Type material name..."
                className="flex-1 min-w-[180px] text-xs bg-greish/70 text-darkText px-3 py-2 rounded-full border border-primary/20 outline-none focus:border-primary"
              />
              <button
                type="button"
                onClick={() => {
                  handleNewMaterial();
                  setShowInput(false);
                }}
                className="text-xs bg-primary text-neutral font-semibold px-3.5 py-2 rounded-full cursor-pointer whitespace-nowrap shrink-0"
              >
                Save
              </button>

        <div className="mt-2 flex flex-col gap-2">
          {showInput &&(
            <div className="flex items-centers gap-2">
              <input
              type="text"
              value={newMaterial}
              onChange={(e)=>setNewMaterial(e.target.value)}
              placeholder="Type material name..."
              className="text-xs bg-greish/70 text-darkText px-3 py-1.5 rounded-full border outline-none focus:border-primary"
              />
              <button
              type="button"
              onClick={() => {
             handleNewMaterial();
             setShowInput(false);}}
               className="text-xs bg-primary text-neutral font-semibold px-3 py-1.5 rounded-full cursor-pointer"
               >
               Save
               </button>

            </div>
          )}

          <div>
            <button

              type="button"
              onClick={() => setShowInput((prev) => !prev)}
              className="text-xs inline-flex items-center gap-1 bg-greish/70 rounded-full font-semibold px-3 py-1.5 transition hover:bg-greish cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" />
              <span>Add Material</span>

            type="button"
            onClick={()=>setShowInput(!showInput)}
            className="text-xs flex items-center bg-greish/70 rounded-full font-semibold px-2 py-1 transition hover:bg-greish cursor-pointer"
            >
              <Plus className="self-center w-3 h-3 mr-1" />
               Add Material

            </button>
          </div>
        </div>


      
        <div className="flex flex-wrap gap-3 sm:gap-4 mt-4 w-full min-w-0">
          <div className="flex flex-col flex-1 min-w-[180px]">
            <label
              htmlFor="height"
              className="text-xs font-semibold text-primary/70 mb-1.5"
            >
              HEIGHT
            </label>
            <div className="flex items-center justify-between gap-2 bg-greish/70 border-2 border-primary/20 rounded-2xl px-3 py-2 focus-within:border-primary transition-colors">
              <input
                id="height"
                type="text"
                name="height"
                value={values.height}
                onChange={(e) => handleChange("height", e.target.value)}
                className="bg-transparent text-darkText text-sm rounded-md w-full min-w-0 focus:outline-none"
              />
              <span className="text-xs sm:text-sm font-semibold text-primary/70 shrink-0">
                cm
              </span>
            </div>
          </div>

          <div className="flex flex-col flex-1 min-w-[180px]">
            <label
              htmlFor="DIAMETER"
              className="text-xs font-semibold text-primary/70 mb-1.5"
            >
              BASE DIAMETER
            </label>
            <div className="flex items-center justify-between gap-2 bg-greish/70 border-2 border-primary/20 rounded-2xl px-3 py-2 focus-within:border-primary transition-colors">
              <input
                id="DIAMETER"
                type="text"
                name="diameter"
                value={values.diameter}
                onChange={(e) => handleChange("diameter", e.target.value)}
                className="bg-transparent text-darkText text-sm rounded-md w-full min-w-0 focus:outline-none"
              />
              <span className="text-xs sm:text-sm font-semibold text-primary/70 shrink-0">
                cm
              </span>
            </div>
          </div>

          <div className="flex flex-col flex-1 min-w-[180px]">
            <label
              htmlFor="WEIGHT"
              className="text-xs font-semibold text-primary/70 mb-1.5"
            >
              NET WEIGHT
            </label>
            <div className="flex items-center justify-between gap-2 bg-greish/70 rounded-2xl border-2 border-primary/20 px-3 py-2 focus-within:border-primary transition-colors">
              <input
                id="WEIGHT"
                type="text"
                name="weight"
                value={values.weight}
                onChange={(e) => handleChange("weight", e.target.value)}
                className="bg-transparent text-darkText text-sm rounded-md w-full min-w-0 focus:outline-none"
              />
              <span className="text-xs sm:text-sm font-semibold text-primary/70 shrink-0">

        {/* Measurements sec */}
        <div className="flex items-center gap-3">
          <div className="m-2 flex flex-col mt-3 flex-1">
            <label
              htmlFor="height"
              className="text-xs font-semibold text-primary/70 m-2"
            >
              HEIGHT
            </label>
            <div className="flex items-center justify-between bg-greish/70 border-2 border-primary/20 rounded-2xl px-2 py-2 focus-within:border-primary transition-colors">
              <input
                id="height"
                type="text"
                name="height" value={values.height} onChange={(e) => handleChange("height", e.target.value)}
                className="bg-transparent text-darkText rounded-md w-full min-w-0 focus:outline-none"
              />
              <span className="text-sm font-semibold text-primary/70">cm</span>
            </div>
          </div>

          <div className="m-2 flex flex-col mt-3 flex-1">
            <label
              htmlFor="DIAMETER"
              className="text-xs font-semibold text-primary/70 m-2"
            >
              BASE DIAMETER
            </label>
            <div className="flex items-center justify-between bg-greish/70 border-2 border-primary/20 rounded-2xl px-2 py-2 focus-within:border-primary transition-colors">
              <input
                id="DIAMETER"
                type="text"
               name="diameter" value={values.diameter} onChange={(e) => handleChange("diameter", e.target.value)}
                className="bg-transparent text-darkText rounded-md w-full min-w-0 focus:outline-none"
              />
              <span className="text-sm font-semibold text-primary/70">cm</span>
            </div>
          </div>

          <div className="m-2 flex flex-col mt-3 flex-1">
            <label
              htmlFor="WEIGHT"
              className="text-xs font-semibold text-primary/70 m-2"
            >
              NET WEIGHT
            </label>
            <div className="flex items-center justify-between bg-greish/70 rounded-2xl border-2 border-primary/20 px-2 py-2 focus-within:border-primary transition-colors">
              <input
                id="WEIGHT"
                type="text"
                name="weight" value={values.weight} onChange={(e) => handleChange("weight", e.target.value)}
                className="bg-transparent text-darkText rounded-md w-full min-w-0 focus:outline-none"
              />
              <span className="text-sm font-semibold text-primary/70">

                grams
              </span>
            </div>
          </div>
        </div>


     
        <h2 className="text-darkText text-xs sm:text-sm font-semibold mt-5">
          Living Qualities &amp; Guild Certifications
        </h2>

        <div className="flex flex-wrap gap-3 mt-2.5 w-full min-w-0">
          <label className="flex items-center gap-3 flex-1 min-w-[220px] bg-greish/80 rounded-xl cursor-pointer p-3">
            <input
              type="checkbox"
              className="h-4 w-4 cursor-pointer shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <Leaf className="w-4 h-4 shrink-0 text-primary" />
                <span className="text-darkText text-xs font-semibold truncate">
                  Food Safe Glaze
                </span>
              </div>
              <span className="text-xs text-darkText/70 mt-0.5">
                Lead-free, non-toxic
              </span>
            </div>
          </label>

          <label className="flex items-center gap-3 flex-1 min-w-[220px] bg-greish/80 rounded-xl cursor-pointer p-3">
            <input
              type="checkbox"
              className="h-4 w-4 cursor-pointer shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <Droplet className="w-4 h-4 shrink-0 text-primary" />
                <span className="text-darkText text-xs font-semibold truncate">
                  Handwash Recommended
                </span>
              </div>
              <span className="text-xs text-darkText/70 mt-0.5">
                Preserves glaze patina
              </span>
            </div>
          </label>

          <label className="flex items-center gap-3 flex-1 min-w-[220px] bg-greish/80 rounded-xl cursor-pointer p-3">
            <input
              type="checkbox"
              className="h-4 w-4 cursor-pointer shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <TreeDeciduous className="w-4 h-4 shrink-0 text-primary" />
                <span className="text-darkText text-xs font-semibold truncate">
                  Plastic-Free Packaging
                </span>
              </div>
              <span className="text-xs text-darkText/70 mt-0.5">
                Recycled wood wool
              </span>
            </div>
          </label>
        </div>
      </section>

      {/* SECTION 04: Fair-Trade Pricing & Batch Inventory */}
      <section className="flex flex-col w-full min-w-0 bg-white/50 rounded-xl p-4 sm:p-6 mt-5">
        <div className="flex flex-wrap items-center justify-between gap-2 w-full">
          <div className="flex items-center gap-1.5">
            <Coins className="w-4 h-4 text-primary shrink-0" />
            <span
              id="sec4"
              className="text-xs text-darkText/50 font-semibold scroll-mt-32"
            >
              SECTION 04
            </span>
          </div>

          <span className="text-xs text-primary font-semibold bg-pink-200 py-1 px-2.5 rounded-full shrink-0">
            Kiln Batch #04
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-semibold font-header text-primary mt-2">
          Fair-Trade Pricing &amp; Batch Inventory
        </h1>

        <div className="flex flex-wrap gap-4 sm:gap-6 mt-4 w-full min-w-0 items-start">
          <div className="flex flex-col flex-1 min-w-[240px]">
            <label
              htmlFor="price"
              className="text-darkText text-xs sm:text-sm font-semibold mb-2"
            >
              Artisan Fair Price ($ USD)
            </label>
            <div className="flex items-center justify-between bg-greish/70 rounded-xl border-2 border-primary/20 px-3 py-2 focus-within:border-primary transition-colors">
              <span className="text-lg font-semibold text-darkText mr-2 font-header shrink-0">

        <h3 className="text-darkText text-sm font-semibold mt-3">
          Living Qualities &amp; Guild Certifications
        </h3>

        <div className="flex gap-3 w-full">
          <label className="flex mt-2 bg-greish/80 rounded-md cursor-pointer p-3 flex-1 min-w-0">
            <input
              type="checkbox"
              className="self-center ml-3 h-4 w-4 cursor-pointer shrink-0"
            />
            <div className="flex flex-col ml-2 justify-center">
              <div className="flex min-w-0">
                <Leaf className="self-center w-4 h-4 ml-2 shrink-0" />
                <span className="text-darkText ml-1 text-xs font-semibold">
                  Food Safe Glaze
                </span>
              </div>
              <div className="text-xs text-darkText/70 min-w-0">
                Lead-free, non-toxic
              </div>
            </div>
          </label>

          <label className="flex mt-2 bg-greish/80 rounded-md cursor-pointer p-3 flex-1 min-w-0">
            <input
              type="checkbox"
              className="self-center ml-3 h-4 w-4 cursor-pointer shrink-0"
            />
            <div className="flex flex-col ml-2 justify-center">
              <div className="flex min-w-0">
                <Droplet className="self-center w-4 h-4 ml-2 shrink-0" />
                <span className="text-darkText ml-1 text-xs font-semibold">
                  Handwash Recommended
                </span>
              </div>
              <div className="text-xs text-darkText/70">
                Preserves glaze patina
              </div>
            </div>
          </label>

          <label className="flex mt-2 bg-greish/80 rounded-md cursor-pointer p-3 flex-1 min-w-0">
            <input
              type="checkbox"
              className="self-center ml-3 h-4 w-4 cursor-pointer shrink-0"
            />
            <div className="flex flex-col ml-2 justify-center">
              <div className="flex flex-1 min-w-0">
                <TreeDeciduous className="self-center w-4 h-4 ml-2 shrink-0" />
                <span className="text-darkText ml-1 text-xs font-semibold">
                  Plastic-Free Packaging
                </span>
              </div>
              <div className="text-xs text-darkText/70">
                Recycled wood wool
              </div>
            </div>
          </label>
        </div>
      </div>

      {/* SECTION 04: Fair-Trade Pricing & Batch Inventory */}
      <div className="flex flex-col w-full bg-white/50 rounded-xl p-6 relative mt-5">
        <div className="flex items-center w-full">
          <Coins className="self-center w-4 h-4 text-primary mr-1" />
          <div id="sec4"className="text-xs text-darkText/50 font-semibold">
            SECTION 04
          </div>
          <div className="ml-auto text-xs text-primary font-semibold bg-pink-200 py-1 px-2 rounded-full">
            Kiln Batch #04
          </div>
        </div>

        <h1 className="text-2xl font-semibold font-header text-primary">
          Fair-Trade Pricing &amp; Batch Inventory
        </h1>

        <div className="flex gap-6">
          <div className="flex flex-col flex-1">
            <label
              htmlFor="price"
              className="text-darkText text-sm font-semibold mt-6 mb-2"
            >
              Artisan Fair Price ($ USD)
            </label>
            <div className="flex items-center justify-between bg-greish/70 rounded-xl border-2 border-primary/20 px-2 py-2 focus-within:border-primary transition-colors">
              <span className="text-lg font-semibold text-darkText mr-2 font-header">

                $
              </span>
              <input
                id="price"
                type="text"

                name="price"
                value={values.price}
                onChange={(e) => handleChange("price", e.target.value)}
                className="bg-transparent text-darkText text-lg sm:text-xl font-semibold font-header rounded-md w-full min-w-0 focus:outline-none"
              />
            </div>
            <p className="text-xs text-darkText/70 mt-1.5 leading-relaxed">
              Reflects your studio time, fuel, and materials.
            </p>
          </div>

          <div className="flex flex-col flex-1 min-w-[240px] rounded-2xl bg-greish/70 p-4">
            <div className="flex flex-wrap justify-between gap-2 items-center">
              <span className="text-xs sm:text-sm text-darkText">
                Your Direct Studio Yield (92%):
              </span>
              <span className="text-base sm:text-lg font-semibold text-darkText font-header shrink-0">
                $87.40
              </span>
            </div>

            <div className="w-full bg-neutral h-1.5 rounded-full mt-2.5 min-w-0">
              <div className="h-full w-[92%] rounded-full bg-primary" />
            </div>

            <p className="text-xs text-darkText/60 mt-2.5 font-semibold leading-relaxed">
              The 8% Craftique steward fee includes global carbon-neutral
              courier offset, organic wool packing supplies fund, and zero
              credit-card fees.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mt-5 w-full min-w-0">
          <div className="flex flex-col flex-1 min-w-[200px]">
            <label
              htmlFor="Studio-Batch-SKU"
              className="text-darkText text-xs sm:text-sm font-semibold mb-1.5"

               name="price" value={values.price} onChange={(e) => handleChange("price", e.target.value)}
                className="bg-transparent text-darkText text-xl font-semibold font-header rounded-md w-full min-w-0 focus:outline-none"
              />
            </div>
            <div className="text-xs text-darkText/70 mt-1">
              Reflects your studio time, fuel, and materials.
            </div>
          </div>

          <div className="flex flex-col rounded-2xl bg-greish/70 mt-3 p-4 w-[50%]">
            <div className="flex justify-between gap-4 items-center">
              <div className="text-sm">Your Direct Studio Yield (92%):</div>
              <div className="text-lg font-semibold text-darkText font-header">
                $87.40
              </div>
            </div>

            <div className="w-full bg-neutral h-1.5 rounded-full mt-2 min-w-0">
              <div className="h-full w-[92%] rounded-full bg-primary" />
            </div>

            <div className="text-xs text-darkText/50 mt-2 font-semibold">
              The 8% Craftique steward fee includes global carbon-neutral
              courier offset, organic wool packing supplies fund, and zero
              credit-card fees.
            </div>
          </div>
        </div>

        <div className="flex gap-3 flex-1 min-w-0">
          <div className="flex flex-col">
            <label
              htmlFor="Studio-Batch-SKU"
              className="text-darkText text-sm font-semibold mt-6 mb-2"

            >
              Studio Batch SKU
            </label>
            <input
              id="Studio-Batch-SKU"
              type="text"

              name="sku"
              value={values.sku}
              onChange={(e) => handleChange("sku", e.target.value)}
              className="w-full min-w-0 text-darkText text-sm p-2.5 bg-greish/70 rounded-md border-2 border-primary/20 outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="flex flex-col flex-1 min-w-[200px]">
            <label
              htmlFor="In-Stock-Quantity"
              className="text-darkText text-xs sm:text-sm font-semibold mb-1.5"
            >
              In-Stock Quantity
            </label>
            <div className="flex border-2 border-primary/20 rounded-md w-full min-w-0">
              <button
                id="minus"
                type="button"
                onClick={() => {
                  if (count > 0) {
                    setCount(count - 1);
                  }
                }}
                className="font-semibold text-darkText rounded-l-md text-sm px-3.5 bg-greish/70 shrink-0 text-center outline-none cursor-pointer hover:bg-greish transition-colors"

             name="sku" value={values.sku} onChange={(e) => handleChange("sku", e.target.value)}
              className="text-darkText text-md p-2 bg-greish/70 rounded-md border-2 border-primary/20 min-w-0 outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="flex flex-col flex-1 min-w-0">
            <label
              htmlFor="In-Stock-Quantity"
              className="text-darkText text-sm font-semibold mt-6 mb-2"
            >
              In-Stock Quantity
            </label>
            <div className="flex border-2 border-primary/20 rounded-md ">
              <button
                id="minus"
                type="button"
                onClick={()=>{
                  if(count>0){
                  setCount(count-1)}
                }}
                className="font-semibold text-darkText rounded-l-md text-md px-3 bg-greish/70 min-w-0 text-center outline-none cursor-pointer"

              >
                -
              </button>
              <input
                id="In-Stock-Quantity"
                type="text"
                value={count}

                className="font-semibold text-darkText text-sm p-2.5 bg-greish/70 min-w-0 w-full text-center outline-none"

                onChange={(e)=>setCount(Number(e.target.value))}
                className="font-semibold text-darkText text-md p-2 bg-greish/70 min-w-0 w-full text-center outline-none"

              />
              <button
                id="plus2"
                type="button"

                onClick={() => setCount(count + 1)}
                className="font-semibold text-darkText rounded-r-md text-sm px-3.5 bg-greish/70 shrink-0 text-center outline-none cursor-pointer hover:bg-greish transition-colors"

                onClick={()=>setCount(count+1)}
                className="font-semibold text-darkText rounded-r-md text-md px-3 bg-greish/70 min-w-0 text-center outline-none cursor-pointer"

              >
                +
              </button>
            </div>
          </div>


          <div className="flex flex-col flex-1 min-w-[200px]">
            <label
              htmlFor="Production-Model"
              className="text-darkText text-xs sm:text-sm font-semibold mb-1.5"

          <div className="flex flex-col flex-1 min-w-0">
            <label
              htmlFor="Production-Model"
              className="text-darkText text-sm font-semibold mt-6 mb-2"

            >
              Production Model
            </label>
            <select
              id="Production-Model"

              name="productionModel"
              value={values.productionModel}
              onChange={(e) => handleChange("productionModel", e.target.value)}
              className="w-full min-w-0 text-darkText text-sm p-2.5 bg-greish/70 rounded-md border-2 border-primary/20 outline-none focus:border-primary transition-colors"

             name="productionModel" value={values.productionModel} onChange={(e) => handleChange("productionModel", e.target.value)}
              className="text-darkText text-sm p-2 bg-greish/70 rounded-md border-2 border-primary/20 flex-1 min-w-0 outline-none focus:border-primary transition-colors"

            >
              <option>In-Stock (Dispatches 48h)</option>
              <option>Made-to-Order (Lead 3 wks)</option>
              <option>Numbered Limited Edition</option>
            </select>
          </div>
        </div>

      </section>

      
      <div className="mt-4 bg-greish/70 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full p-3.5 sm:p-4 min-w-0">
        <button
          type="button"
          onClick={() => {
            onDiscard();
            setCount(12);
            setMaterials([...rawMaterials]);
          }}
          className="text-darkText font-semibold text-xs sm:text-sm inline-flex items-center justify-center sm:justify-start transition hover:text-red-700 cursor-pointer py-1"
        >
          <Trash className="w-4 h-4 mr-2 shrink-0" />
          <span>Discard Changes</span>
        </button>

        <div className="flex flex-col sm:flex-row gap-2 sm:items-center w-full sm:w-auto">
          <button
            type="button"
            className="w-full sm:w-auto bg-neutral/80 text-darkText text-xs sm:text-sm font-semibold py-2.5 px-4 rounded-full whitespace-nowrap transition duration-200 hover:bg-greish cursor-pointer text-center"
            onClick={() => alert("Draft saved successfully!")}
          >
            Save Draft
          </button>

          <button
            type="button"
            className="w-full sm:w-auto flex items-center justify-center bg-primary/90 text-neutral text-xs sm:text-sm font-semibold py-2.5 px-4 rounded-full whitespace-nowrap transition duration-200 hover:bg-primary cursor-pointer"
            onClick={() => alert("Creation Published!")}
          >
            <Check className="w-4 h-4 mr-2 shrink-0" />
            <span>Publish Handcrafted Creation</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default SpecsAndPricingSection;

      </div>

      {/* Finishing & saving bar */}
      <div className="mt-4 bg-greish/70 rounded-xl flex items-center justify-between w-full p-3">
        <button
  type="button"
  onClick={() => {
    onDiscard();
    setCount(12);
    setMaterials(rawMaterials);
  }}
  className="text-darkText font-semibold text-sm flex items-center transition hover:text-red-700 cursor-pointer"
>
  <Trash className="self-center w-4 h-4 mr-2 shrink-0" />
  Discard Changes
</button>

        <div className="flex gap-2 items-center">
          <button
            type="button"
            className="bg-neutral/70 text-darkText text-sm font-semibold py-2 px-4 rounded-full whitespace-nowrap transition duration-500 hover:bg-greish cursor-pointer"
          onClick={()=>alert("Draft saved successfully!")}
          >
            save draft
          </button>
          <button
            type="button"
            className="flex items-center bg-primary/85 text-neutral text-sm font-semibold py-2 px-4 rounded-full whitespace-nowrap transition duration-500 hover:bg-primary cursor-pointer"
          onClick={()=>alert("Creation Published!")}
          >
            <Check className="self-center w-4 h-4 mr-2 shrink-0" />
            Publish Handcrafted Creation
          </button>
        </div>
      </div>
    </>
  );
}

export default SpecsAndPricingSection;


