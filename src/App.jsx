import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useSearchParams } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import Header from './components/Header';

import LoginModal from './components/LoginModal';
import CompanyListingPage from './pages/CompanyListingPage';
import CompanyDetailPage from './pages/CompanyDetailPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

function AppLayout() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchUrlVal = searchParams.get('search') || '';

  const [searchInput, setSearchInput] = useState(searchUrlVal);

  useEffect(() => {
    setSearchInput(searchUrlVal);
  }, [searchUrlVal]);

  const [currentUser, setCurrentUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/?search=${encodeURIComponent(searchInput)}`);
  };

  const handleResetSearch = () => {
    setSearchInput('');
    navigate('/');
  };

  const handleLoginSubmit = (name) => {
    if (!name.trim()) return;
    setCurrentUser({ name: name.trim() });
    setShowLoginModal(false);
    toast.success(`👋 Welcome back, ${name.trim()}!`);
  };

  return (
    <div className="flex flex-col min-h-screen w-full">
      {/* react-hot-toast Container */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: 'text-[1.4rem] font-sans rounded-[0.8rem] py-[1.2rem] px-[2.4rem] bg-[#333] text-[#fff] shadow-[0_0.4rem_1.6rem_rgba(0,0,0,0.2)]',
          success: {
            iconTheme: {
              primary: 'var(--color-primary)',
              secondary: '#fff'
            }
          }
        }}
      />

      {/* HEADER COMPONENT */}
      <Header
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        onSearchSubmit={handleSearchSubmit}
        onResetSearch={handleResetSearch}
        currentUser={currentUser}
        onLogout={() => { setCurrentUser(null); toast.success('Logged out.'); }}
        onLoginClick={() => setShowLoginModal(true)}
      />

      {/* MAIN CONTAINER ROUTES */}
      <main className="flex-1 w-full max-w-[75%] mx-auto py-[4rem] px-[2rem] pb-[8rem] max-md:py-[2rem] max-md:px-[2rem] max-md:pb-[6rem]">
        <Routes>
          <Route path="/" element={<CompanyListingPage currentUser={currentUser} />} />
          <Route path="/company/:id" element={<CompanyDetailPage currentUser={currentUser} />} />
        </Routes>
      </main>



      {/* LOGIN MODAL */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSubmit={handleLoginSubmit}
      />
    </div>
  );
}
