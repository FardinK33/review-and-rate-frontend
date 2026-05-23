import React from 'react';
import { IconClose } from './icons';

export const LoginModal = ({ isOpen, onClose, onLoginSubmit }) => {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.elements.loginName.value;
    onLoginSubmit(name);
  };

  return (
    <div className="fixed inset-0 bg-black/45 backdrop-blur-[0.4rem] z-[1000] flex items-center justify-center animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-[1.6rem] w-full max-w-[40rem] shadow-lg relative overflow-hidden flex flex-col animate-scale-up max-md:max-w-full max-md:h-full max-md:rounded-none max-md:justify-center z-[10]" onClick={(e) => e.stopPropagation()}>
        {/* Background decorative circles */}
        <div className="absolute -top-[4rem] left-[4rem] w-[12rem] h-[12rem] rounded-full bg-gradient-to-br from-[rgba(217,0,255,0.2)] to-[rgba(27,0,255,0.2)] pointer-events-none z-0"></div>
        <div className="absolute -top-[2rem] -left-[2rem] w-[12rem] h-[12rem] rounded-full bg-gradient-to-br from-[#d900ff] to-[#1b00ff] opacity-100 pointer-events-none z-0"></div>

        {/* Simple X close button from Figma */}
        <button 
          type="button" 
          className="absolute right-[2.4rem] top-[2.4rem] bg-transparent border-none cursor-pointer text-[#333] transition-all duration-150 ease-out z-10 hover:text-primary hover:rotate-90" 
          onClick={onClose}
        >
          <IconClose />
        </button>
        
        <div className="p-[5rem_4rem_4rem_4rem] relative z-[2] max-md:p-[4rem_2.4rem_3rem_2.4rem]">
          <h2 className="text-[2.4rem] font-bold mb-[1.5rem] text-neutral-black text-center font-title">Login / SignUp</h2>
          <p className="font-body text-[1.3rem] text-neutral-medium mb-[3rem] text-center">
            Enter your name to simulate a signed-in state, which automatically pre-fills your reviewer identity when posting!
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-[2rem]">
            <div className="flex flex-col gap-[0.8rem] text-left">
              <label className="font-body text-[1.4rem] font-medium text-neutral-medium">Your Name</label>
              <input 
                name="loginName"
                type="text" 
                className="font-body text-[1.4rem] h-[4.2rem] py-[0.8rem] px-[1.6rem] border border-neutral-border rounded-[0.8rem] bg-white outline-none transition-colors duration-150 ease-out w-full focus:border-primary placeholder-neutral-light shadow-sm" 
                placeholder="Enter your name (e.g. Jorgue Watson)" 
                required
                autoFocus
              />
            </div>
            
            {/* Centered Save Submit button */}
            <div className="flex justify-center mt-[1rem]">
              <button 
                type="submit" 
                className="inline-flex items-center justify-center font-title text-[1.4rem] font-semibold py-[1.2rem] px-[4.5rem] rounded-full border-none cursor-pointer transition-all duration-300 ease-out bg-primary text-white shadow-md hover:opacity-90 hover:shadow-lg"
              >
                Enter System
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
