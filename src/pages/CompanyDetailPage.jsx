import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import ReviewCard from '../components/ReviewCard';
import AddReviewModal from '../components/AddReviewModal';
import StarRating from '../components/StarRating';
import { IconChevronDown, IconLocation } from '../components/icons';
import { formatDate } from '../utils/helpers';
import * as api from '../api';

export function CompanyDetailPage({ currentUser }) {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read URL search params
  const reviewSort = searchParams.get('sortBy') || 'newest';

  // Details and reviews state
  const [companyDetails, setCompanyDetails] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [totalReviews, setTotalReviews] = useState(0);

  const [showAddReviewModal, setShowAddReviewModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Helper to synchronize URL parameter values
  const updateParams = (newParams) => {
    const nextParams = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, val]) => {
      if (val === null || val === undefined || val === '') {
        nextParams.delete(key);
      } else {
        nextParams.set(key, val);
      }
    });
    setSearchParams(nextParams);
  };

  // Fetch company detailed profile info
  const fetchCompanyDetails = async () => {
    try {
      const details = await api.getCompanyDetails(id);
      setCompanyDetails(details);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to load company profile.');
    }
  };

  // Fetch sorted reviews
  const fetchReviews = async () => {
    setLoading(true);
    try {
      const revData = await api.getCompanyReviews(id, reviewSort);
      setReviews(revData.reviews || []);
      setTotalReviews(revData.totalReviews || 0);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to load reviews.');
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch company profile details when ID shifts
  useEffect(() => {
    if (id) {
      fetchCompanyDetails();
    }
  }, [id]);

  // Re-fetch reviews list when details, sorting parameters update
  useEffect(() => {
    if (id) {
      fetchReviews();
    }
  }, [id, reviewSort]);

  // Submit a new review form
  const handleAddReviewSubmit = async (newReviewData, resetFormCallback) => {
    if (!newReviewData.fullName || !newReviewData.subject || !newReviewData.reviewText || !newReviewData.rating) {
      toast.error('Please fill in all fields and select a rating.');
      return;
    }

    try {
      await api.addReview({
        companyId: id,
        fullName: newReviewData.fullName,
        subject: newReviewData.subject,
        reviewText: newReviewData.reviewText,
        rating: newReviewData.rating
      });
      toast.success('Thank you! Review submitted successfully!');
      setShowAddReviewModal(false);
      resetFormCallback();

      fetchCompanyDetails();
      fetchReviews();
    } catch (err) {
      toast.error(`Error: ${err.message}`);
    }
  };



  return (
    <div>
      <div className="flex items-end justify-between gap-[2.4rem] pb-[3.2rem] mb-[2rem] border-b border-neutral-border max-md:flex-col max-md:items-stretch max-md:gap-[1.6rem] max-md:pb-[2.4rem] w-full pointer-events-none select-none">
        {/* Left Part */}
        <div className="flex items-end gap-[1.8rem] flex-1 flex-nowrap max-md:flex-wrap max-md:gap-[1.6rem] opacity-0">
          <div className="flex-1 max-w-[42rem] flex flex-col gap-[0.8rem] max-md:max-w-full w-full">
            <label className="font-body text-[1.4rem] font-medium text-neutral-medium">Select City</label>
            <div className="relative flex items-center w-full">
              <select className="w-full h-[3.8rem] py-[0.6rem] text-[1.4rem] border border-neutral-border rounded-[0.6rem] bg-white appearance-none outline-none">
                <option value="">Select City...</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            className="h-[3.5rem] shrink-0 inline-flex items-center justify-center font-title text-[1.4rem] font-semibold px-[2.8rem] rounded-[0.6rem] border-none"
          >
            Find Company
          </button>

          <button
            type="button"
            className="h-[3.5rem] ml-20 shrink-0 inline-flex items-center justify-center font-title text-[1.4rem] font-semibold px-[2.4rem] rounded-[0.6rem] border-none"
          >
            + Add Company
          </button>
        </div>

        {/* Right Part */}
        <div className="w-[15rem] shrink-0 flex flex-col gap-[0.8rem] max-md:w-full opacity-0">
          <label className="font-body text-[1.4rem] font-medium text-neutral-medium">Sort:</label>
          <div className="relative flex items-center w-full">
            <select className="w-full h-[3.8rem] py-[0.6rem] text-[1.4rem] border border-neutral-border rounded-[0.6rem] bg-white appearance-none outline-none">
              <option value="name">Name</option>
            </select>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-[#fff3f3] text-[#d32f2f] py-[1.6rem] px-[2.4rem] rounded-[0.8rem] border-l-[0.4rem] border-solid border-[#d32f2f] mb-[3rem] text-left">
          <strong className="block mb-[0.4rem]">Connection Alert:</strong>
          {error}
        </div>
      )}

      {/* Selected Company Header Card & Reviews Unified Container */}
      {companyDetails && (
        <div className="bg-white rounded-[1.2rem] shadow-lg p-[3.2rem] text-left max-md:p-[2rem] mb-[3rem]">
          {/* Company Details Block */}
          <div className="flex gap-[2.4rem] items-center justify-between pb-[2.4rem] max-md:flex-col max-md:items-start max-md:gap-[1.6rem]">
            <div className="flex gap-[2.4rem] items-center flex-1 min-w-0 max-md:flex-col max-md:items-start max-md:gap-[1.6rem]">
              {/* Dynamic Logo Emblem */}
              <div
                className="w-[8.8rem] h-[8.8rem] rounded-[1.2rem] flex items-center justify-center text-white font-title text-[3.2rem] font-bold shrink-0 shadow-[inset_0_0_1.2rem_rgba(0,0,0,0.12)] max-md:w-[6.4rem] max-md:h-[6.4rem] max-md:text-[2.4rem] select-none"
                style={{ backgroundColor: companyDetails.logoColor || 'var(--color-primary)' }}
              >
                {companyDetails.logoText || 'C'}
              </div>

              {/* Info details */}
              <div className="flex-1 flex flex-col gap-[0.6rem] min-w-0">
                <h2 className="text-[2.2rem] font-bold text-neutral-black font-title tracking-tight">{companyDetails.name}</h2>
                <div className="flex items-center gap-[0.6rem] text-neutral-medium text-[1.35rem]">
                  <span className="text-[#888] w-[1.6rem] h-[1.6rem] flex items-center shrink-0"><IconLocation /></span>
                  <span>{companyDetails.location}{companyDetails.city ? `, ${companyDetails.city}` : ''}</span>
                </div>
                <div className="flex items-center gap-[0.8rem] mt-[0.2rem]">
                  <span className="font-title text-[1.5rem] font-bold text-neutral-black">
                    {companyDetails.averageRating > 0 ? companyDetails.averageRating : '0.0'}
                  </span>
                  <StarRating rating={companyDetails.averageRating} />
                  <span className="text-[1.3rem] text-neutral-medium font-bold">{companyDetails.reviewCount} Reviews</span>
                </div>
              </div>
            </div>

            {/* Founded Date & Add Review CTA */}
            <div className="flex flex-col items-end justify-between h-[8.8rem] shrink-0 max-md:flex-row-reverse max-md:items-center max-md:w-full max-md:h-auto max-md:border-t max-md:border-neutral-border max-md:pt-[1.6rem] max-md:mt-[0.8rem]">
              <div className="text-[1.25rem] text-neutral-light font-medium">
                Founded on {formatDate(companyDetails.foundedOn)}
              </div>
              <button
                type="button"
                className="inline-flex items-center justify-center font-title text-[1.4rem] font-semibold py-[0.5rem] px-[2.4rem] rounded-sm border-none cursor-pointer transition-all duration-300 ease-out bg-gradient-to-r from-[#d900ff] to-[#1b00ff] text-white hover:from-[#e533ff] hover:to-[#331cff] active:scale-95 transform shadow-gradient"
                onClick={() => setShowAddReviewModal(true)}
              >
                + Add Review
              </button>
            </div>
          </div>

          {/* Card Horizontal Divider line */}
          <div className="border-t border-neutral-border my-[2.4rem] -mx-[3.2rem] max-md:-mx-[2rem]"></div>

          {/* Reviews List Area Header with count & sort */}
          <div className="flex justify-between items-center mb-[2rem] gap-[2rem] max-md:flex-col max-md:items-stretch max-md:gap-[1.2rem]">
            <div className="text-[1.3rem] text-neutral-light font-medium flex items-center">
              Result Found: {totalReviews}
            </div>
          </div>

          {loading && reviews.length === 0 ? (
            <div className="text-center py-[5rem] px-0 text-neutral-medium">
              Loading reviews...
            </div>
          ) : reviews.length === 0 ? (
            <div className="py-[6rem] px-[2.4rem] text-neutral-medium text-center">
              <h3>No reviews posted yet for {companyDetails.name}.</h3>
              <p className="mt-[1rem]">Click "+ Add Review" to post the first review!</p>
            </div>
          ) : (
            <div className="flex flex-col">
              {reviews.map((review) => (
                <ReviewCard
                  key={review._id}
                  review={review}
                />
              ))}
            </div>
          )}
        </div>
      )}



      {/* ADD REVIEW MODAL */}
      <AddReviewModal
        isOpen={showAddReviewModal}
        onClose={() => setShowAddReviewModal(false)}
        onSubmit={handleAddReviewSubmit}
        currentUser={currentUser}
      />
    </div>
  );
}

export default CompanyDetailPage;
