import React, { useState } from 'react';
import { IconClose, IconStar } from './icons';

export const AddReviewModal = ({ isOpen, onClose, onSubmit, currentUser }) => {
  if (!isOpen) return null;

  const [newReview, setNewReview] = useState({
    fullName: '',
    subject: '',
    reviewText: '',
    rating: 5
  });
  const [reviewRatingHover, setReviewRatingHover] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const reviewerName = currentUser ? currentUser.name : newReview.fullName;
    
    onSubmit({
      ...newReview,
      fullName: reviewerName
    }, () => {
      setNewReview({ fullName: '', subject: '', reviewText: '', rating: 5 });
      setReviewRatingHover(0);
    });
  };

  return (
    <div className="fixed inset-0 bg-black/45 backdrop-blur-[0.4rem] z-[1000] flex items-center justify-center animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-[1.6rem] w-full max-w-[48rem] shadow-lg relative overflow-hidden flex flex-col animate-scale-up max-md:max-w-full max-md:h-full max-md:rounded-none max-md:justify-center z-[10]" onClick={(e) => e.stopPropagation()}>
        <div className="absolute -top-[4rem] left-[4rem] w-[12rem] h-[12rem] rounded-full bg-gradient-to-br from-[rgba(217,0,255,0.2)] to-[rgba(27,0,255,0.2)] pointer-events-none z-0"></div>
        <div className="absolute -top-[2rem] -left-[2rem] w-[12rem] h-[12rem] rounded-full bg-gradient-to-br from-[#d900ff] to-[#1b00ff] opacity-100 pointer-events-none z-0"></div>

        <button 
          type="button" 
          className="absolute right-[2.4rem] top-[2.4rem] bg-transparent border-none cursor-pointer text-[#333] transition-all duration-150 ease-out z-10 hover:text-primary hover:rotate-90 w-[2.4rem] h-[2.4rem]" 
          onClick={onClose}
        >
          <IconClose />
        </button>

        <div className="p-[5rem_4rem_4rem_4rem] relative z-[2] max-md:p-[4rem_2.4rem_3rem_2.4rem]">
          <h2 className="text-[2.4rem] font-bold mb-[3rem] text-neutral-black text-center font-title">Add Review</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-[2rem]">
            <div className="flex flex-col gap-[0.8rem] text-left">
              <label className="font-body text-[1.4rem] font-medium text-neutral-medium">Full Name</label>
              {currentUser ? (
                <input 
                  type="text" 
                  className="font-body text-[1.4rem] h-[4.2rem] py-[0.8rem] px-[1.6rem] border border-neutral-border rounded-[0.8rem] bg-neutral-bg cursor-not-allowed text-neutral-medium font-semibold outline-none w-full" 
                  value={currentUser.name} 
                  disabled 
                />
              ) : (
                <input 
                  type="text" 
                  className="font-body text-[1.4rem] h-[4.2rem] py-[0.8rem] px-[1.6rem] border border-neutral-border rounded-[0.8rem] bg-white outline-none transition-colors duration-150 ease-out w-full focus:border-primary placeholder-neutral-light" 
                  placeholder="Enter Your Name" 
                  value={newReview.fullName}
                  onChange={(e) => setNewReview({ ...newReview, fullName: e.target.value })}
                  required
                />
              )}
            </div>

            <div className="flex flex-col gap-[0.8rem] text-left">
              <label className="font-body text-[1.4rem] font-medium text-neutral-medium">Subject</label>
              <input 
                type="text" 
                className="font-body text-[1.4rem] h-[4.2rem] py-[0.8rem] px-[1.6rem] border border-neutral-border rounded-[0.8rem] bg-white outline-none transition-colors duration-150 ease-out w-full focus:border-primary placeholder-neutral-light" 
                placeholder="Review Summary Subject" 
                value={newReview.subject}
                onChange={(e) => setNewReview({ ...newReview, subject: e.target.value })}
                required
              />
            </div>

            <div className="flex flex-col gap-[0.8rem] text-left">
              <label className="font-body text-[1.4rem] font-medium text-neutral-medium">Review text</label>
              <textarea 
                className="font-body text-[1.4rem] py-[0.8rem] px-[1.6rem] border border-neutral-border rounded-[0.8rem] bg-white outline-none transition-colors duration-150 ease-out w-full focus:border-primary placeholder-neutral-light resize-none min-h-[10rem]" 
                rows={4}
                placeholder="Write detailed feedback about this company..." 
                value={newReview.reviewText}
                onChange={(e) => setNewReview({ ...newReview, reviewText: e.target.value })}
                required
              />
            </div>

            <div className="flex flex-col gap-[0.8rem] text-left">
              <div className="flex justify-between items-center mt-[0.4rem]">
                <div className="flex items-center gap-[1.6rem]">
                  <span className="font-body text-[1.4rem] font-medium text-neutral-medium">Rating</span>
                  <div className="flex gap-[0.4rem] items-center">
                    {[1, 2, 3, 4, 5].map((stars) => {
                      const isActive = (reviewRatingHover || newReview.rating) >= stars;
                      return (
                        <button 
                          key={stars}
                          type="button" 
                          className="bg-transparent border-none cursor-pointer p-[0.2rem] transition-all duration-150 ease-out hover:scale-120 active:scale-95 focus:outline-none w-[3.2rem] h-[3.2rem] flex items-center justify-center"
                          onClick={() => setNewReview({ ...newReview, rating: stars })}
                          onMouseEnter={() => setReviewRatingHover(stars)}
                          onMouseLeave={() => setReviewRatingHover(0)}
                        >
                          <span className="w-[2.4rem] h-[2.4rem] flex items-center justify-center">
                            <IconStar filled={isActive} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <span className="font-body text-[1.4rem] text-neutral-light font-medium select-none">
                  {(reviewRatingHover || newReview.rating) === 5 && 'Excellent'}
                  {(reviewRatingHover || newReview.rating) === 4 && 'Satisfied'}
                  {(reviewRatingHover || newReview.rating) === 3 && 'Good'}
                  {(reviewRatingHover || newReview.rating) === 2 && 'Fair'}
                  {(reviewRatingHover || newReview.rating) === 1 && 'Poor'}
                </span>
              </div>
            </div>

            <div className="flex justify-center mt-[1rem]">
              <button 
                type="submit" 
                className="inline-flex items-center justify-center font-title text-[1.4rem] font-semibold py-[1.2rem] px-[4.5rem] rounded-full border-none cursor-pointer transition-all duration-300 ease-out bg-primary text-white hover:opacity-90"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddReviewModal;
