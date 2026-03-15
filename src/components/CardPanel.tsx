'use client'

import { useReducer } from 'react';
import Card from './Card';

export default function CardPanel() {
  const ratingReducer = (state: Map<string, number>, action: { type: string; venueName: string; rating?: number | null }) => {
    const newState = new Map(state);
    switch (action.type) {
      case 'SET_RATING':
        if (action.rating !== undefined && action.rating !== null) {
          newState.set(action.venueName, action.rating);
        }
        return newState;
      case 'REMOVE_RATING':
        newState.delete(action.venueName);
        return newState;
      default:
        return state;
    }
  };

  const [ratingMap, dispatch] = useReducer(ratingReducer, new Map<string, number>());

  return (
    <div className="w-full flex flex-col items-center">
      <div className="flex flex-row justify-center gap-10 flex-wrap w-full mb-10">
        <Card 
          venueName="The Bloom Pavilion" 
          imgSrc="/img/bloom.jpg" 
          rating={ratingMap.get("The Bloom Pavilion") || 0}
          onRatingChange={(venueName, rating) => dispatch({ type: 'SET_RATING', venueName, rating })}
        />
        <Card 
          venueName="Spark Space" 
          imgSrc="/img/sparkspace.jpg" 
          rating={ratingMap.get("Spark Space") || 0}
          onRatingChange={(venueName, rating) => dispatch({ type: 'SET_RATING', venueName, rating })}
        />
        <Card 
          venueName="The Grand Table" 
          imgSrc="/img/grandtable.jpg" 
          rating={ratingMap.get("The Grand Table") || 0}
          onRatingChange={(venueName, rating) => dispatch({ type: 'SET_RATING', venueName, rating })}
        />
      </div>

      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-2xl font-bold text-center text-[#704F54] mb-4">Rating List</h3>
        <div className="space-y-2">
          {Array.from(ratingMap).map(([venueName, rating]) => (
            <div 
              key={venueName} 
              data-testid={venueName}
              className="flex justify-between items-center py-2 px-4 border rounded-md cursor-pointer hover:bg-gray-100 transition-colors"
              onClick={() => dispatch({ type: 'REMOVE_RATING', venueName })}
            >
              <span className="font-medium text-gray-700">{venueName}</span>
              <span className="text-gray-900 font-bold">Rating: {rating}</span>
            </div>
          ))}
          {ratingMap.size === 0 && (
            <div className="text-center text-gray-500 py-4">No ratings yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}