import { Rating } from '@mui/material';
import InteractiveCard from './InteractiveCard';

interface CardProps {
  venueName: string;
  imgSrc: string;
  rating?: number;
  onRatingChange?: (venueName: string, rating: number | null) => void;
}

export default function Card({ venueName, imgSrc, rating = 0, onRatingChange }: CardProps) {
  return (
    <InteractiveCard>
      
      <div className="w-[320px] h-[400px] flex flex-col">
        
        <div className="w-full h-[70%] relative rounded-t-lg overflow-hidden">
          <img src={imgSrc} alt={venueName} className="object-cover w-full h-full" />
        </div>

        <div className="w-full h-[30%] p-4 flex flex-col justify-center items-center bg-white rounded-b-lg">
          <h3 className="text-center font-semibold mb-2 text-gray-800">{venueName}</h3>
          {onRatingChange && (
            <div onClick={(e) => e.stopPropagation()}>
              <Rating
                name={`${venueName} Rating`}
                id={`${venueName} Rating`}
                data-testid={`${venueName} Rating`}
                value={rating}
                onChange={(event, newValue) => {
                  onRatingChange(venueName, newValue);
                }}
              />
            </div>
          )}
        </div>

      </div>
    </InteractiveCard>
  );
}