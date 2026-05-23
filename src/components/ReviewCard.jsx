import React from 'react';
import StarRating from './StarRating';
import { formatDate } from '../utils/helpers';

export const ReviewCard = ({ review }) => {
  if (!review) return null;

  // Unsplash mock images map for premium user experience
  const avatars = {
    'Jorgue Watson': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
    'Jenny kole': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    'Ayush Patel': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  };

  const avatarUrl = avatars[review.fullName] || null;

  // Initials fallback
  const initials = (review.fullName || 'User')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0].toUpperCase())
    .join('');

  return (
    <div className="flex gap-[2rem] text-left py-[2.4rem] px-0 border-b border-neutral-border last:border-b-0 items-start">
      {/* Avatar Column */}
      <div className="shrink-0">
        {avatarUrl ? (
          <img 
            src={avatarUrl} 
            alt={review.fullName} 
            className="w-[4.4rem] h-[4.4rem] rounded-full object-cover select-none border border-neutral-border"
          />
        ) : (
          <div className="w-[4.4rem] h-[4.4rem] rounded-full bg-gradient-to-r from-[#d900ff] to-[#1b00ff] text-white flex items-center justify-center font-title text-[1.6rem] font-semibold select-none">
            {initials || 'U'}
          </div>
        )}
      </div>

      {/* Content Column */}
      <div className="flex-1 flex flex-col gap-[0.4rem] min-w-0">
        {/* Name and Star Ratings Row */}
        <div className="flex items-center justify-between w-full">
          <h4 className="text-[1.55rem] font-bold text-neutral-black font-title leading-none">{review.fullName || 'Anonymous'}</h4>
          <div className="flex text-star gap-[0.2rem] items-center shrink-0">
            <StarRating rating={review.rating} />
          </div>
        </div>

        {/* Date and Time Subtitle */}
        <span className="text-[1.2rem] text-neutral-light font-medium">
          {formatDate(review.createdAt)}, {new Date(review.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
        </span>

        {/* Review Description Text */}
        <p className="text-[1.4rem] text-neutral-dark leading-[1.6] mt-[0.8rem] pr-[2rem] font-body">
          {review.reviewText}
        </p>
      </div>
    </div>
  );
};

export default ReviewCard;
