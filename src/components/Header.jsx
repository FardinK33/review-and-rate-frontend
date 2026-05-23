import React from 'react';
import { IconSearch } from './icons';

export const Header = ({
  searchInput,
  setSearchInput,
  onSearchSubmit,
  onResetSearch,
  currentUser,
  onLogout,
  onLoginClick
}) => {

  console.log("Header Rendered")
  return (
    <header className="bg-white border-b border-neutral-border sticky top-0 z-[100] shadow-md">
      <div className="max-w-[85%] mx-auto py-[1.4rem] px-[2rem] flex items-center justify-between gap-[3rem] max-md:flex-col max-md:items-stretch max-md:py-[1.5rem] max-md:gap-[1.5rem]">
        {/* Logo element */}
        <div className="flex items-center gap-[1.2rem] cursor-pointer no-underline select-none shrink-0" onClick={onResetSearch}>
          <div className="w-[4rem] h-[4rem] bg-gradient-to-r from-[#d900ff] to-[#1b00ff] rounded-full flex items-center justify-center text-white shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-[3rem]">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          </div>
          <h1 className="font-title text-[2.2rem] text-neutral-black tracking-[-0.02em]">
            <span className="font-light">Review</span><span className="text-primary font-medium">&</span><span className="font-extrabold text-neutral-black">RATE</span>
          </h1>
        </div>

        {/* Search form towards right */}
        <form className="ml-auto w-full max-w-[45rem] relative max-md:max-w-full max-md:ml-0 max-md:order-3" onSubmit={onSearchSubmit}>
          <input
            type="text"
            className="w-full h-[3.5rem] py-[0.8rem] pr-[4.5rem] pl-[1.2rem] border border-[#d1d5db] rounded-[0.6rem] bg-white outline-none text-[1.35rem] text-neutral-dark transition-all duration-150 ease-out focus:border-primary placeholder-neutral-light"
            placeholder="Search..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit" className="absolute right-[1.6rem] top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-primary flex items-center w-[1.8rem] h-[1.8rem] hover:scale-110 transition-transform">
            <IconSearch />
          </button>
        </form>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-[2rem] shrink-0">
          {currentUser ? (
            <div className="flex items-center gap-[1.5rem]">
              <span className="text-[1.4rem] font-semibold text-primary">
                🧑‍💻 {currentUser.name}
              </span>
              <button
                type="button"
                className="inline-flex items-center justify-center font-body text-[1.4rem] font-medium py-[0.4rem] px-[1rem] bg-transparent text-neutral-dark border-none cursor-pointer transition-all duration-300 ease-out whitespace-nowrap hover:text-primary"
                onClick={onLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                className="inline-flex items-center justify-center font-body text-[1.45rem] font-semibold py-[0.8rem] px-[1rem] bg-transparent text-neutral-dark border-none cursor-pointer transition-all duration-300 ease-out whitespace-nowrap hover:text-primary"
                onClick={onLoginClick}
              >
                SignUp
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center font-body text-[1.45rem] font-semibold py-[0.8rem] px-[1rem] bg-transparent text-neutral-dark border-none cursor-pointer transition-all duration-300 ease-out whitespace-nowrap hover:text-primary"
                onClick={onLoginClick}
              >
                Login
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
