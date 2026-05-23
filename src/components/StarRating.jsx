import React from 'react';
import { IconStar } from './icons';

export const StarRating = ({ rating = 0 }) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.4 && rating % 1 <= 0.8;
  
  for (let i = 1; i <= 5; i++) {
    const starIcon = i <= fullStars 
      ? <IconStar filled={true} />
      : (i === fullStars + 1 && hasHalf)
        ? <IconStar half={true} />
        : <IconStar filled={false} />;
        
    stars.push(
      <span key={i} className="w-[1.6rem] h-[1.6rem] flex items-center justify-center text-star">
        {starIcon}
      </span>
    );
  }
  return <div className="flex gap-[0.2rem] items-center">{stars}</div>;
};

export default StarRating;
