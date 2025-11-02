import { useStrategyGame } from "@/lib/stores/useStrategyGame";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import type { Card } from "@/lib/stores/useStrategyGame";
import { playSound } from "@/lib/sounds";

export function CardSelection() {
  const { pendingCardChoices, cities, currentPlayer, selectCard, awaitingCardSelection } = useStrategyGame();
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null);

  if (!awaitingCardSelection || currentPlayer !== "player" || pendingCardChoices.length !== 2) {
    return null;
  }

  const playerCities = cities.filter(c => c.owner === "player");

  const handleConfirm = () => {
    if (selectedCard && selectedCityId) {
      playSound('cardSelect');
      selectCard(selectedCard, selectedCityId);
      setSelectedCard(null);
      setSelectedCityId(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 md:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl p-4 md:p-8 max-w-4xl w-full mx-2 md:mx-4 shadow-2xl border-4 border-purple-400 my-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 text-center">
          🎴 Choose Your Card
        </h2>
        <p className="text-sm md:text-base text-gray-600 text-center mb-4 md:mb-6">
          Pick one card to add to your city. The other returns to the deck.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 mb-4 md:mb-6">
          {pendingCardChoices.map((card) => (
            <div
              key={card.id}
              onClick={() => setSelectedCard(card)}
              className={`p-4 md:p-6 rounded-xl border-4 cursor-pointer transition-all transform hover:scale-105 ${
                selectedCard?.id === card.id
                  ? "border-purple-500 bg-purple-50 shadow-lg"
                  : "border-gray-300 bg-gradient-to-br from-blue-50 to-green-50 hover:border-purple-300"
              }`}
            >
              <div className="text-5xl md:text-6xl text-center mb-3 md:mb-4">{card.icon}</div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 text-center mb-2">
                {card.name}
              </h3>
              <p className="text-sm md:text-base text-gray-600 text-center mb-3 md:mb-4">{card.description}</p>
              
              <div className="text-xs md:text-sm text-gray-700 bg-white/60 rounded-lg p-2 md:p-3">
                <div className="font-semibold mb-1">Bonus per turn:</div>
                {Object.entries(card.effect as Record<string, number>).map(([resource, value]) => (
                  <div key={resource} className="flex justify-between items-center">
                    <span className="capitalize">{resource}</span>
                    <span className="font-bold text-green-600">+{value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {selectedCard && (
          <div className="mb-4 md:mb-6">
            <h3 className="text-base md:text-lg font-bold text-gray-800 mb-2 md:mb-3">
              Select a city to apply this boost:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
              {playerCities.map((city) => (
                <div
                  key={city.id}
                  onClick={() => setSelectedCityId(city.id)}
                  className={`p-3 md:p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedCityId === city.id
                      ? "border-green-500 bg-green-50"
                      : "border-gray-300 bg-gray-50 hover:border-green-300"
                  }`}
                >
                  <div className="font-bold text-gray-800">{city.name}</div>
                  <div className="text-xs md:text-sm text-gray-600">
                    {city.improvements.length} improvements
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-center">
          <Button
            onClick={handleConfirm}
            disabled={!selectedCard || !selectedCityId}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 md:px-8 py-2 md:py-3 text-base md:text-lg disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
          >
            Confirm Selection
          </Button>
        </div>
      </div>
    </div>
  );
}
