import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import CompanyCard from '../components/CompanyCard';
import AddCompanyModal from '../components/AddCompanyModal';
import { IconLocation, IconChevronDown } from '../components/icons';
import * as api from '../api';

export function CompanyListingPage({ currentUser }) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read URL parameters
  const searchQuery = searchParams.get('search') || '';
  const cityFilter = searchParams.get('city') || '';
  const companySort = searchParams.get('sortBy') || 'name';

  // Component states
  const [companies, setCompanies] = useState([]);
  const [totalCompanies, setTotalCompanies] = useState(0);

  const [selectedCity, setSelectedCity] = useState(cityFilter);
  const [allCities, setAllCities] = useState([]);

  const [showAddCompanyModal, setShowAddCompanyModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sync state drop-down with URL when page updates
  useEffect(() => {
    setSelectedCity(cityFilter);
  }, [cityFilter]);

  // Synchronize URL parameters helper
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

  // Compile full unique cities list from all registrations
  useEffect(() => {
    const fetchAllCities = async () => {
      try {
        const data = await api.getCompanies('', '', '');
        const companyList = data.companies || [];
        const cities = Array.from(new Set(companyList.map(c => c.city))).filter(Boolean);
        setAllCities(cities);
      } catch (err) {
        console.error("Failed to compile cities list:", err);
      }
    };
    fetchAllCities();
  }, []);

  // Fetch companies list matching criteria
  const fetchCompanies = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getCompanies(searchQuery, cityFilter, companySort);
      setCompanies(data.companies || []);
      setTotalCompanies(data.totalCompanies || 0);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to connect to backend.');
    } finally {
      setLoading(false);
    }
  };

  // Refresh whenever filter/sort shift in URL
  useEffect(() => {
    fetchCompanies();
  }, [searchQuery, cityFilter, companySort]);

  // Submit add company profile form
  const handleAddCompanySubmit = async (newCompany, resetFormCallback) => {
    if (!newCompany.name || !newCompany.location || !newCompany.foundedOn || !newCompany.city) {
      toast.error('Please fill in all fields.');
      return;
    }

    try {
      const created = await api.addCompany(newCompany);
      toast.success('Company profile added successfully!');
      setShowAddCompanyModal(false);
      resetFormCallback();

      // Update local dropdown list dynamically
      if (created.city && !allCities.includes(created.city)) {
        setAllCities(prev => [...prev, created.city]);
      }

      fetchCompanies();
    } catch (err) {
      toast.error(`Error: ${err.message}`);
    }
  };

  return (
    <div>
      {error && (
        <div className="bg-[#fff3f3] text-[#d32f2f] py-[1.6rem] px-[2.4rem] rounded-[0.8rem] border-l-[0.4rem] border-solid border-[#d32f2f] mb-[3rem] text-left">
          <strong className="block mb-[0.4rem]">Connection Alert:</strong>
          {error}
        </div>
      )}

      {/* Filter control row */}
      <div className="flex items-end justify-between gap-[2.4rem] pb-[3.2rem] mb-[3.2rem] border-b border-neutral-border max-md:flex-col max-md:items-stretch max-md:gap-[1.6rem] max-md:pb-[2.4rem] w-full">
        {/* Left Part: Select City Filter, Find Company & Add Company Buttons */}
        <div className="flex items-end gap-[1.8rem] flex-1 flex-nowrap max-md:flex-wrap max-md:gap-[1.6rem]">
          <div className="flex-1 max-w-[42rem] flex flex-col gap-[0.8rem] max-md:max-w-full w-full">
            <label className="font-body text-[1.4rem] font-medium text-neutral-medium">Select City</label>
            <div className="relative flex items-center w-full">
              <select
                className="w-full h-[3.8rem] py-[0.6rem] pr-[4.5rem] pl-[1.6rem] text-[1.4rem] border border-neutral-border rounded-[0.6rem] bg-white appearance-none outline-none cursor-pointer text-neutral-dark focus:border-primary"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
              >
                <option value="">Select City...</option>
                <option value="Indore">Indore, Madhya Pradesh, India</option>
                {allCities.map(city => (
                  city !== 'Indore' && <option key={city} value={city}>{city}</option>
                ))}
              </select>
              <span className="absolute right-[1.6rem] w-[1.8rem] h-[1.8rem] text-primary pointer-events-none flex items-center justify-center"><IconLocation /></span>
            </div>
          </div>

          <button
            type="button"
            className="h-[3.5rem] shrink-0 inline-flex items-center justify-center font-title text-[1.4rem] font-semibold px-[2.8rem] rounded-[0.6rem] border-none cursor-pointer transition-all duration-300 ease-out bg-gradient-to-r from-[#d900ff] to-[#1b00ff] text-white hover:from-[#e533ff] hover:to-[#331cff] active:scale-95 transform"
            onClick={() => updateParams({ city: selectedCity })}
          >
            Find Company
          </button>

          <button
            type="button"
            className="h-[3.5rem] ml-20 shrink-0 inline-flex items-center justify-center font-title text-[1.4rem] font-semibold px-[2.4rem] rounded-[0.6rem] border-none cursor-pointer transition-all duration-300 ease-out bg-gradient-to-r from-[#d900ff] to-[#1b00ff] text-white hover:from-[#e533ff] hover:to-[#331cff] active:scale-95 transform"
            onClick={() => setShowAddCompanyModal(true)}
          >
            + Add Company
          </button>
        </div>

        {/* Right Part: Sort dropdown with label on top */}
        <div className="w-[15rem] shrink-0 flex flex-col gap-[0.8rem] max-md:w-full">
          <label className="font-body text-[1.4rem] font-medium text-neutral-medium">Sort:</label>
          <div className="relative flex items-center w-full">
            <select
              className="w-full h-[3.8rem] py-[0.6rem] pr-[3.6rem] pl-[1.6rem] text-[1.4rem] border border-neutral-border rounded-[0.6rem] bg-white appearance-none outline-none cursor-pointer text-neutral-dark focus:border-primary"
              value={companySort}
              onChange={(e) => updateParams({ sortBy: e.target.value })}
            >
              <option value="name">Name</option>
              <option value="average">Average</option>
              <option value="rating">Rating</option>
              <option value="location">Location</option>
            </select>
            <span className="absolute right-[1.6rem] top-1/2 -translate-y-1/2 w-[1.6rem] h-[1.6rem] pointer-events-none text-neutral-dark flex items-center justify-center">
              <IconChevronDown />
            </span>
          </div>
        </div>
      </div>

      {/* Results Header count */}
      <div className="text-[1.3rem] text-neutral-light mb-[2rem] text-left">
        Result Found: {totalCompanies}
      </div>

      {/* Company Cards List */}
      {loading && companies.length === 0 ? (
        <div className="text-center py-[5rem] px-0 text-neutral-medium">
          Loading companies list...
        </div>
      ) : companies.length === 0 ? (
        <div className="bg-white py-[8rem] px-[2.4rem] rounded-lg text-neutral-medium text-center border border-neutral-border">
          <h3>No companies found matching your search.</h3>
          <p className="mt-[1rem]">Click "+ Add Company" to register a new profile!</p>
        </div>
      ) : (
          <div className="flex flex-col gap-[2.4rem]">
            {companies.map((company) => (
              <CompanyCard
                key={company._id}
                company={company}
                actionButton={
                  <button
                    type="button"
                    className="inline-flex items-center justify-center font-title text-[1.4rem] font-semibold py-[0.5rem] px-[2rem] rounded-sm border-none cursor-pointer transition-all duration-300 ease-out whitespace-nowrap bg-neutral-dark text-white hover:bg-neutral-black hover:-translate-y-[0.1rem]"
                    onClick={() => navigate(`/company/${company._id}`)}
                  >
                    Detail Review
                  </button>
                }
              />
            ))}
          </div>
      )}

      {/* ADD COMPANY MODAL */}
      <AddCompanyModal
        isOpen={showAddCompanyModal}
        onClose={() => setShowAddCompanyModal(false)}
        onSubmit={handleAddCompanySubmit}
      />
    </div>
  );
}

export default CompanyListingPage;
