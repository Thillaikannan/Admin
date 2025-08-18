"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store";
import { logout } from "../../store/slices/authSlice";

// Import different assets for each panel
import goWheelsLogo from "../../assets/Black Primary Logo.png"; // Replace with your Go Wheels logo
import agencyLogo from "../../assets/Mint Icon.png"; // Replace with your Agency logo

import useSession from "../../store/hooks/useSession";

export default function LandingPage() {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  const [showDashboardMenu, setShowDashboardMenu] = useState(false);
  const [dashboardType, setDashboardType] = useState<'agency' | 'goWheels'>('goWheels');
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useSession();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowDashboardMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("userSession");
    setIsDropdownOpen(false);
    router.push("/");
  };

  const handleSelectDashboard = (type: 'agency' | 'goWheels') => {
    setDashboardType(type);
    setShowDashboardMenu(false);
    // You might want to update the URL based on the selected dashboard
    // if (type === 'agency') {
    //   router.push('/agency');
    // } else {
    //   router.push('/go-wheels');
    // }
  };

  const renderDashboardMenu = () => (
    <div
      ref={menuRef}
      className="absolute top-full left-0 mt-2 bg-white rounded-md shadow-lg py-1 z-50 min-w-[200px]"
    >
      <div
        onClick={() => handleSelectDashboard('agency')}
        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
      >
        Agency Admin Portal
      </div>
      <div
        onClick={() => handleSelectDashboard('goWheels')}
        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
      >
        Go Wheels Admin Panel
      </div>
    </div>
  );

  const logoSrc = dashboardType === 'agency' ? agencyLogo : goWheelsLogo;
  const mainTitle = dashboardType === 'agency' ? "Agency Admin Portal" : "Go Wheels Admin Panel";
  const mainSubtitle = dashboardType === 'agency' ? "Manage your travel agency's operations in one place." : "Oversee, manage, and grow the Go Wheels network.";
  const centralText = dashboardType === 'agency' ? "Start Your Journey with Us" : "Go Wheels";
  const centralSubtext = dashboardType === 'agency' ? "Join our travel network and manage drivers, vehicles, and trips — all in one place." : "Naik, jalan, sampai";

  return (
    <div className="h-screen flex flex-col font-custom" style={{ background: "#00b262" }}>
      <div className="flex justify-between items-center px-8 py-4 relative">
        {/* Left side: Logo and text */}
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16" style={{ backgroundColor: '#ffd600', borderRadius: '50%'}}>
            <Image
              src={logoSrc}
              alt={`${dashboardType} Logo`}
              fill
              style={{ objectFit: "contain" }}
              priority
            />
          </div>
          <div className="relative">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setShowDashboardMenu(!showDashboardMenu)}
            >
              <h1 className="font-bold text-lg" style={{ color: "#ffd600" }}>
                {mainTitle}
              </h1>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className={`w-4 h-4 text-white transition-transform duration-200 ${showDashboardMenu ? 'rotate-180' : ''}`}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </div>
            {showDashboardMenu && renderDashboardMenu()}
            <p className="text-white text-sm mt-1">
              {mainSubtitle}
            </p>
          </div>
        </div>

        {/* Right side: Buttons or Profile Avatar */}
        <div className="flex justify-end gap-2 p-4 relative">
          {isAuthenticated ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-lg font-bold"
              >
                {user?.agencyName ? user.agencyName.charAt(0).toUpperCase() : 'U'}
              </button>
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                  <div className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Hello, {user?.agencyName}!
                  </div>
                  <div
                    onClick={handleLogout}
                    className="cursor-pointer block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Logout
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              {dashboardType === 'agency' && (
                <Link href="/register">
                  <button className={`px-4 py-2 rounded ${pathname === "/register" ? "text-black bg-[#ffd600]" : "bg-green-800 text-white"}`}>
                    REGISTER
                  </button>
                </Link>
              )}
              <Link href="/login">
                <button className={`px-4 py-2 rounded ${pathname === "/login" ? "text-black bg-[#ffd600]" : "bg-green-800 text-white"}`}>
                  LOGIN
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
      
      <div className="flex-1 flex flex-col justify-center items-center text-white">
        <div className="w-full max-w-[600px] flex justify-center items-center">
          <Image
            src={goWheelsLogo} // The large logo in the center
            alt="Go Wheels Logo"
            width={700}
            height={400}
            style={{ objectFit: "contain" }}
            priority
            sizes="(max-width: 700px) 100vw, 700px"
          />
        </div>
        {/* <div className="mt-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold font-custom">{centralText}</h2>
            <p className="text-sm mt-2 font-custom">{centralSubtext}</p>
        </div> */}
      </div>
    </div>
  );
}