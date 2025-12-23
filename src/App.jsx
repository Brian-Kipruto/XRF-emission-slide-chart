import React, { useState, useEffect, useRef } from 'react';
import { elements } from './data';
import './App.css';
import InfoSection from './components/InfoSection';
import Footer from './components/Footer';
import { Helmet } from 'react-helmet';
import { Analytics } from "@vercel/analytics/next"

function App() {
  
  const [sliderIndex, setSliderIndex] = useState(21); // Starts at Titanium
  
  // --- Search State ---
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef(null);

  const currentElement = elements[sliderIndex];

  const formatValue = (val) => {
    if (val === null || val === undefined) return '---';
    return val.toFixed(2);
  };

  // --- Search Logic ---
  const filteredElements = elements
    .map((el, index) => ({ ...el, originalIndex: index }))
    .filter(el => {
      const q = searchQuery.toLowerCase();
      return (
        el.name.toLowerCase().includes(q) || 
        el.symbol.toLowerCase().includes(q) || 
        el.z.toString().includes(q)
      );
    });

  const handleSelectElement = (index) => {
    setSliderIndex(index);
    setSearchQuery('');
    setShowDropdown(false);
  };

  // Close dropdown if clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    /* 1. OUTER WRAPPER */
    <div className="min-h-screen flex flex-col bg-[#1a1a1a] text-white font-sans">
      
      {/* --- SEO IMPLEMENTATION START --- */}
      <Helmet>
        {/* Dynamic Title: Changes as user slides, great for UX */}
        <title>{`${currentElement.name} (${currentElement.symbol}) | XRF Slide Rule`}</title>
        
        {/* Main SEO Description */}
        <meta 
          name="description" 
          content="Digital XRF Slide Rule. A free interactive tool to calculate and view characteristic X-ray emission energies (K-lines, L-lines, M-lines) for spectroscopy analysis." 
        />
        
        {/* Keywords */}
        <meta name="keywords" content="XRF, X-ray Fluorescence, Emission Energies, K-alpha, L-alpha, Spectroscopy, Nuclear Science, Periodic Table" />

        {/* Social / Open Graph Tags */}
        <meta property="og:title" content="XRF Slide Rule - Emission Line Analyzer" />
        <meta property="og:description" content="Interactive lookup for X-ray fluorescence emission energies." />
        <meta property="og:type" content="website" />

        {/* Structured Data (JSON-LD) for Rich Results */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "XRF Slide Rule",
              "applicationCategory": "ScientificTool",
              "operatingSystem": "Web Browser",
              "description": "A digital slide rule for visualizing X-ray fluorescence emission energies.",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              }
            }
          `}
        </script>
      </Helmet>
      {/* --- SEO IMPLEMENTATION END --- */}

      {/* 2. MAIN CONTENT */}
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center">
        
        <header className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-2">
            XRF Slide Rule
          </h1>
          <p className="text-slate-400 text-lg">
            Digital Emission Line Analyzer
          </p>
        </header>

        {/* --- Search Bar Component --- */}
        <div className="search-container" ref={searchRef}>
          <input 
            type="text" 
            placeholder="Search by Symbol, Name or Z..." 
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            className="search-input"
          />
          
          {/* Dropdown Results */}
          {showDropdown && searchQuery && (
            <div className="search-dropdown">
              {filteredElements.length > 0 ? (
                filteredElements.map((el) => (
                  <div 
                    key={el.z} 
                    className="search-item"
                    onClick={() => handleSelectElement(el.originalIndex)}
                  >
                    <span className="search-symbol">{el.symbol}</span>
                    <span className="search-name">{el.name}</span>
                    <span className="search-z">Z={el.z}</span>
                  </div>
                ))
              ) : (
                <div className="search-item no-results">No elements found</div>
              )}
            </div>
          )}
        </div>

        {/* THE DISPLAY WINDOW */}
        <div className="display-window">
          <div className="element-card">
            <div className="atomic-number">{currentElement.z}</div>
            <div className="text-6xl font-bold text-cyan-400 mb-2">{currentElement.symbol}</div>
            <div className="name">{currentElement.name}</div>
          </div>

          <div className="emission-data">
            <div className="line-group k-lines">
              <h3>K-Series (keV)</h3>
              <div className="row">
                <span>K&alpha;</span>
                <span className="value">{formatValue(currentElement.ka)}</span>
              </div>
              <div className="row">
                <span>K&beta;</span>
                <span className="value">{formatValue(currentElement.kb)}</span>
              </div>
            </div>

            <div className="line-group l-lines">
              <h3>L-Series (keV)</h3>
              <div className="row">
                <span>L&alpha;</span>
                <span className="value">{formatValue(currentElement.la)}</span>
              </div>
              <div className="row">
                <span>L&beta;</span>
                <span className="value">{formatValue(currentElement.lb)}</span>
              </div>
            </div>

            {/* M-SERIES */}
            {(currentElement.ma || currentElement.mb) && (
              <div className="line-group m-lines">
                <h3>M-Series (keV)</h3>
                <div className="row">
                  <span>M&alpha;</span>
                  <span className="value">{formatValue(currentElement.ma)}</span>
                </div>
                <div className="row">
                  <span>M&beta;</span>
                  <span className="value">{formatValue(currentElement.mb)}</span>
                </div>
              </div>
            )}
          </div>
        </div>

       {/* THE SLIDER CONTROL */}
        <div className="slider-container">
          <label>Slide to Select Element</label>
          <input 
            type="range" 
            min="0" 
            max={elements.length - 1} 
            step="1"
            value={sliderIndex}
            onChange={(e) => setSliderIndex(parseInt(e.target.value))}
            className="main-slider"
          />
          
          <div className="slider-ticks">
              {elements.map((el, i) => {
                // Optimization: Only render the visible ticks (every 5th + the active one)
                const isVisible = i % 5 === 0 || i === sliderIndex;
                
                if (!isVisible) return null; 

                return (
                  <span 
                    key={el.symbol} 
                    className={i === sliderIndex ? 'tick active' : 'tick'}
                    style={{ 
                      // Mathematically position the tick based on its index
                      left: `${(i / (elements.length - 1)) * 100}%` 
                    }} 
                  >
                    {el.symbol}
                  </span>
                );
              })}
          </div>
        </div>

        {/* Info Section sits at the bottom of Main */}
        <InfoSection />
        <Analytics/>

      </main>

      {/* 3. FOOTER: Sits outside main, at the very bottom */}
      <Footer />
      
    </div>
  );
}

export default App;