import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { IconClose, IconLocation, IconCalendar } from './icons';

export const AddCompanyModal = ({ isOpen, onClose, onSubmit }) => {
  if (!isOpen) return null;

  const [newCompany, setNewCompany] = useState({
    name: '',
    location: '',
    foundedOn: '',
    city: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    if (newCompany.foundedOn > today) {
      toast.error('Founded date cannot be in the future.');
      return;
    }
    onSubmit(newCompany, () => {
      setNewCompany({ name: '', location: '', foundedOn: '', city: '' });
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
          <h2 className="text-[2.4rem] font-bold mb-[3rem] text-neutral-black text-center font-title">Add Company</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-[2rem]">
            <div className="flex flex-col gap-[0.8rem] text-left">
              <label className="font-body text-[1.4rem] font-medium text-neutral-medium">Company name</label>
              <input
                type="text"
                className="font-body text-[1.4rem] h-[4.2rem] py-[0.8rem] px-[1.6rem] border border-neutral-border rounded-[0.8rem] bg-white outline-none transition-colors duration-150 ease-out w-full focus:border-primary placeholder-neutral-light"
                placeholder="Enter..."
                value={newCompany.name}
                onChange={(e) => setNewCompany({ ...newCompany, name: e.target.value })}
                required
              />
            </div>

            <div className="flex flex-col gap-[0.8rem] text-left">
              <label className="font-body text-[1.4rem] font-medium text-neutral-medium">Location</label>
              <div className="relative flex items-center w-full">
                <input
                  type="text"
                  className="font-body text-[1.4rem] h-[4.2rem] py-[0.8rem] pr-[4.5rem] pl-[1.6rem] border border-neutral-border rounded-[0.8rem] bg-white outline-none transition-colors duration-150 ease-out w-full focus:border-primary placeholder-neutral-light"
                  placeholder="Select Location"
                  value={newCompany.location}
                  onChange={(e) => setNewCompany({ ...newCompany, location: e.target.value })}
                  required
                />
                <span className="absolute right-[1.6rem] w-[1.8rem] h-[1.8rem] text-[#888] pointer-events-none flex items-center justify-center"><IconLocation /></span>
              </div>
            </div>

            <div className="flex flex-col gap-[0.8rem] text-left">
              <label className="font-body text-[1.4rem] font-medium text-neutral-medium">Founded on</label>
              <div className="relative flex items-center w-full">
                <input
                  type="date"
                  max={new Date().toISOString().split('T')[0]}
                  className="font-body text-[1.4rem] h-[4.2rem] py-[0.8rem] pr-6 pl-[1.6rem] border border-neutral-border rounded-[0.8rem] bg-white outline-none transition-colors duration-150 ease-out w-full focus:border-primary placeholder-neutral-light"
                  value={newCompany.foundedOn}
                  onChange={(e) => setNewCompany({ ...newCompany, foundedOn: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-[0.8rem] text-left">
              <label className="font-body text-[1.4rem] font-medium text-neutral-medium">City</label>
              <input
                type="text"
                className="font-body text-[1.4rem] h-[4.2rem] py-[0.8rem] px-[1.6rem] border border-neutral-border rounded-[0.8rem] bg-white outline-none transition-colors duration-150 ease-out w-full focus:border-primary placeholder-neutral-light"
                placeholder="Enter City Name (e.g. Indore)"
                value={newCompany.city}
                onChange={(e) => setNewCompany({ ...newCompany, city: e.target.value })}
                required
              />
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

export default AddCompanyModal;
