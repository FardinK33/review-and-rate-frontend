import React from 'react';
import { IconLocation } from './icons';
import StarRating from './StarRating';
import { formatDate } from '../utils/helpers';

export const CompanyCard = ({ company, actionButton }) => {
  if (!company) return null;

  return (
    <div className="bg-white rounded-md shadow-md p-[2.4rem] flex gap-[2.4rem] items-center transition-all duration-300 ease-out text-left hover:-translate-y-[0.15rem] hover:shadow-lg max-md:flex-col max-md:items-start max-md:p-[2rem] max-md:gap-[1.6rem]">
      <div
        className="w-[8.8rem] h-[8.8rem] rounded-[1.2rem] flex items-center justify-center text-white font-title text-[3.2rem] font-bold shrink-0 shadow-[inset_0_0_1.2rem_rgba(0,0,0,0.12)] max-md:w-[6.4rem] max-md:h-[6.4rem] max-md:text-[2.4rem] select-none"
        style={{ backgroundColor: company.logoColor || 'var(--color-primary)' }}
      >
        {company.logoText || 'C'}
      </div>

      <div className="flex-1 flex flex-col gap-[0.6rem] min-w-0">
        <h3 className="text-[1.85rem] font-bold text-neutral-black font-title tracking-tight">{company.name}</h3>
        <div className="flex items-center gap-[0.6rem] text-neutral-medium text-[1.35rem]">
          <span className="text-[#888] w-[1.6rem] h-[1.6rem] flex items-center shrink-0"><IconLocation /></span>
          <span>{company.location}{company.city ? `, ${company.city}` : ''}</span>
        </div>
        <div className="flex items-center gap-[0.8rem] mt-[0.2rem]">
          <span className="font-title text-[1.5rem] font-bold text-neutral-black">
            {company.averageRating > 0 ? company.averageRating : '0.0'}
          </span>
          <StarRating rating={company.averageRating} />
          <span className="text-[1.3rem] text-neutral-medium font-medium">{company.reviewCount} Reviews</span>
        </div>
      </div>

      <div className="flex flex-col items-end justify-between h-[8.8rem] shrink-0 max-md:flex-row-reverse max-md:items-center max-md:w-full max-md:h-auto max-md:border-t max-md:border-neutral-border max-md:pt-[1.6rem] max-md:mt-[0.8rem]">
        <div className="text-[1.25rem] text-neutral-light font-medium">
          Founded on {formatDate(company.foundedOn)}
        </div>
        {actionButton}
      </div>
    </div>
  );
};

export default CompanyCard;
