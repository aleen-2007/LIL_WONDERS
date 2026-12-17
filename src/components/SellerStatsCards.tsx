import { useEffect, useState } from "react";
import { Van, TrendingUp, Dot, Star } from "lucide-react";


const SellerStatsCards = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [cards, setCards] = useState<any[]>([]);


const SellerStatsCards = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [cards, setCards] = useState<any[]>([]);

  useEffect(() => {
    const fetchCards = async () => {
      setIsLoading(true);
      const response = await fetch(

        "https://6b1c1b4e11ecea21e8b7ecd0.mockapi.io/Stats"

        "https://6b1c1b4e11ecea21e8b7ecd0.mockapi.io/Stats",

      );
      const data = await response.json();
      setCards(data);
      setIsLoading(false);
    };
    fetchCards();
  }, []);

  if (isLoading) {
    return (

      <div className="w-full p-6 sm:p-8 min-h-[30vh] flex items-center justify-center">
        <p className="text-lg sm:text-2xl font-bold text-darkText">Loading...</p>

      <div className="lg:ml-64 p-8 min-h-[70vh] flex items-center justify-center">
        <p className="text-2xl font-bold">Loading...</p>

      </div>
    );
  }

  const handleIcons = (icon: string) => {
    return icon === "van" ? (

      <Van className="h-4 w-4 text-primary" />
    ) : icon === "trending-up" ? (
      <TrendingUp className="h-4 w-4 text-primary" />
    ) : icon === "dot" ? (
      <Dot className="h-5 w-5 text-primary" />
    ) : (
      <Star className="h-4 w-4 text-primary" />
    );
  };

  return (
    <section className="w-full min-w-0 px-4 sm:px-6 mt-2">
      <div className="flex flex-wrap gap-4 sm:gap-5 w-full min-w-0">
        {cards.map((card) => (
          <div
            key={card.id}
            className="flex flex-col justify-between flex-1 min-w-[220px] bg-white/70 p-4 sm:p-5 rounded-xl border border-black/5"
          >
            <div className="flex items-start justify-between gap-2 min-w-0">
              <h2 className="text-xs uppercase font-semibold text-darkText/70 leading-snug">
                {card.title}
              </h2>
              <span className="bg-primary/10 rounded-full p-2 shrink-0 flex items-center justify-center">
                {handleIcons(card.icon)}
              </span>
            </div>

            <div className="font-header mt-3 text-xl sm:text-2xl font-semibold text-darkText truncate">
              {card.price}
            </div>

            <p className="text-xs font-semibold text-darkText/70 mt-3 leading-relaxed">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SellerStatsCards;

      <Van className="h-4 w-4" />
    ) : icon === "trending-up" ? (
      <TrendingUp className="h-4 w-4" />
    ) : icon === "dot" ? (
      <Dot />
    ) : (
      <Star className="h-4 w-4" />
    );
  };
  return (
    <>
      <div className="flex m-3">
        {cards.map((card) => {
          return (
            <div key={card.id} className="flex w-full justify-around mr-5">
              <div className="flex flex-col w-full bg-white/70 p-4 rounded-xl">
                <div className="flex items-center">
                  <div className="flex justify-between w-full">
                    <div className="text-xs flex-1 uppercase font-semibold text-darkText/70">
                      {card.title}
                    </div>
                    <div className="bg-primary/10 rounded-full">
                      {handleIcons(card.icon)}
                    </div>
                  </div>
                </div>

                <div className="font-header mt-2 text-2xl font-semibold">
                  {card.price}
                </div>

                <div className="text-xs font-semibold text-darkText/70 mt-4">
                  {card.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default SellerStatsCards;
