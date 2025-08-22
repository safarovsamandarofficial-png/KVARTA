import React, { useState, useRef, useEffect } from 'react';
import { Heart, Share2, MessageCircle, Search, User, Home, Bookmark, ChevronLeft, ChevronRight, Filter, Bed, Bath, Square, MapPin, Phone, Mail, Star, Sparkles, Eye, ArrowUp, ArrowDown } from 'lucide-react';

const RealEstateApp = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [savedProperties, setSavedProperties] = useState(new Set());
  const [currentImageIndex, setCurrentImageIndex] = useState({});
  const [showFullInfo, setShowFullInfo] = useState({});
  const [currentPropertyIndex, setCurrentPropertyIndex] = useState(0);
  const [filters, setFilters] = useState({
    type: '',
    priceMin: '',
    priceMax: '',
    bedrooms: '',
    location: ''
  });

  const containerRef = useRef(null);
  const touchStartY = useRef(0);
  const touchEndY = useRef(0);

  // Sample property data
  const properties = [
    {
      id: 1,
      images: [
        'https://picsum.photos/400/600?random=1',
        'https://picsum.photos/400/600?random=2',
        'https://picsum.photos/400/600?random=3'
      ],
      price: '$2,500/month',
      type: 'rent',
      title: 'Modern Downtown Loft',
      location: 'Manhattan, NY',
      bedrooms: 2,
      bathrooms: 2,
      area: '1,200 sq ft',
      description: 'Beautiful modern loft in the heart of Manhattan with stunning city views, hardwood floors, and premium appliances.',
      amenities: ['Gym', 'Rooftop', 'Parking', 'Pet Friendly'],
      rating: 4.8,
      featured: true
    },
    {
      id: 2,
      images: [
        'https://picsum.photos/400/600?random=4',
        'https://picsum.photos/400/600?random=5',
        'https://picsum.photos/400/600?random=6'
      ],
      price: '$850,000',
      type: 'sale',
      title: 'Cozy Suburban Home',
      location: 'Brooklyn, NY',
      bedrooms: 3,
      bathrooms: 2,
      area: '1,800 sq ft',
      description: 'Charming family home with a beautiful garden, updated kitchen, and quiet neighborhood perfect for families.',
      amenities: ['Garden', 'Garage', 'Fireplace', 'Updated Kitchen'],
      rating: 4.6,
      featured: false
    },
    {
      id: 3,
      images: [
        'https://picsum.photos/400/600?random=7',
        'https://picsum.photos/400/600?random=8',
        'https://picsum.photos/400/600?random=9'
      ],
      price: '$3,200/month',
      type: 'rent',
      title: 'Luxury Penthouse',
      location: 'SoHo, NY',
      bedrooms: 3,
      bathrooms: 3,
      area: '2,000 sq ft',
      description: 'Stunning penthouse with panoramic city views, marble countertops, and access to exclusive building amenities.',
      amenities: ['Concierge', 'Pool', 'Spa', 'City Views'],
      rating: 4.9,
      featured: true
    },
    {
      id: 4,
      images: [
        'https://picsum.photos/400/600?random=10',
        'https://picsum.photos/400/600?random=11'
      ],
      price: '$1,800/month',
      type: 'rent',
      title: 'Studio Apartment',
      location: 'East Village, NY',
      bedrooms: 1,
      bathrooms: 1,
      area: '600 sq ft',
      description: 'Minimalist studio in trendy East Village, perfect for young professionals. Walking distance to great restaurants and nightlife.',
      amenities: ['Laundry', 'Near Transit', 'Restaurants Nearby'],
      rating: 4.3,
      featured: false
    }
  ];

  // Touch and scroll handlers for TikTok-style navigation
  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    touchEndY.current = e.changedTouches[0].clientY;
    handleSwipe();
  };

  const handleSwipe = () => {
    if (touchStartY.current - touchEndY.current > 50) {
      // Swipe up - next property
      setCurrentPropertyIndex(prev => Math.min(prev + 1, properties.length - 1));
    }
    if (touchEndY.current - touchStartY.current > 50) {
      // Swipe down - previous property
      setCurrentPropertyIndex(prev => Math.max(prev - 1, 0));
    }
  };

  const handleWheel = (e) => {
    e.preventDefault();
    if (e.deltaY > 0) {
      // Scroll down - next property
      setCurrentPropertyIndex(prev => Math.min(prev + 1, properties.length - 1));
    } else {
      // Scroll up - previous property
      setCurrentPropertyIndex(prev => Math.max(prev - 1, 0));
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => container.removeEventListener('wheel', handleWheel);
    }
  }, []);

  const nextImage = (propertyId) => {
    const property = properties.find(p => p.id === propertyId);
    setCurrentImageIndex(prev => ({
      ...prev,
      [propertyId]: ((prev[propertyId] || 0) + 1) % property.images.length
    }));
  };

  const prevImage = (propertyId) => {
    const property = properties.find(p => p.id === propertyId);
    setCurrentImageIndex(prev => ({
      ...prev,
      [propertyId]: ((prev[propertyId] || 0) - 1 + property.images.length) % property.images.length
    }));
  };

  const toggleSave = (propertyId) => {
    setSavedProperties(prev => {
      const newSet = new Set(prev);
      if (newSet.has(propertyId)) {
        newSet.delete(propertyId);
      } else {
        newSet.add(propertyId);
      }
      return newSet;
    });
  };

  const toggleFullInfo = (propertyId) => {
    setShowFullInfo(prev => ({
      ...prev,
      [propertyId]: !prev[propertyId]
    }));
  };

  const filteredProperties = properties.filter(property => {
    if (filters.type && property.type !== filters.type) return false;
    if (filters.bedrooms && property.bedrooms.toString() !== filters.bedrooms) return false;
    if (filters.location && !property.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    return true;
  });

  const TikTokPropertyCard = ({ property }) => {
    const imageIndex = currentImageIndex[property.id] || 0;
    const isExpanded = showFullInfo[property.id];
    const isSaved = savedProperties.has(property.id);

    return (
      <div className="h-screen w-full relative bg-black overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={property.images[imageIndex]} 
            alt={property.title}
            className="w-full h-full object-cover"
          />
          {/* Professional gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30" />
        </div>

        {/* Featured badge */}
        {property.featured && (
          <div className="absolute top-16 left-6 z-20 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black px-4 py-2 rounded-full text-sm font-bold flex items-center shadow-2xl">
            <Sparkles size={14} className="mr-2" />
            FEATURED
          </div>
        )}

        {/* Image navigation */}
        {property.images.length > 1 && (
          <>
            <button 
              onClick={(e) => {e.stopPropagation(); prevImage(property.id);}}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/40 backdrop-blur-md text-white p-3 rounded-full hover:bg-black/60 transition-all duration-300 border border-white/20 shadow-xl z-30"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={(e) => {e.stopPropagation(); nextImage(property.id);}}
              className="absolute right-24 top-1/2 transform -translate-y-1/2 bg-black/40 backdrop-blur-md text-white p-3 rounded-full hover:bg-black/60 transition-all duration-300 border border-white/20 shadow-xl z-30"
            >
              <ChevronRight size={24} />
            </button>
            
            {/* Elegant image indicators */}
            <div className="absolute top-20 right-6 flex flex-col space-y-2 z-30">
              {property.images.map((_, index) => (
                <div 
                  key={index} 
                  className={`w-1 h-6 rounded-full transition-all duration-500 ${
                    index === imageIndex 
                      ? 'bg-white shadow-lg' 
                      : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* TikTok-style action buttons */}
        <div className="absolute right-6 bottom-1/3 flex flex-col space-y-6 z-30">
          <div className="flex flex-col items-center">
            <button 
              onClick={(e) => {e.stopPropagation(); toggleSave(property.id);}}
              className={`p-4 rounded-full backdrop-blur-xl transition-all duration-300 transform hover:scale-110 border-2 shadow-2xl ${
                isSaved 
                  ? 'bg-red-500/90 text-white border-red-400/50 shadow-red-500/25' 
                  : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
              }`}
            >
              <Heart size={28} fill={isSaved ? 'white' : 'none'} strokeWidth={2} />
            </button>
            <span className="text-white text-xs font-medium mt-2 opacity-80">
              {Math.floor(Math.random() * 50) + 10}K
            </span>
          </div>
          
          <div className="flex flex-col items-center">
            <button className="p-4 bg-white/10 backdrop-blur-xl text-white rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-110 border-2 border-white/30 shadow-2xl">
              <Share2 size={28} strokeWidth={2} />
            </button>
            <span className="text-white text-xs font-medium mt-2 opacity-80">Share</span>
          </div>
          
          <div className="flex flex-col items-center">
            <button className="p-4 bg-white/10 backdrop-blur-xl text-white rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-110 border-2 border-white/30 shadow-2xl">
              <MessageCircle size={28} strokeWidth={2} />
            </button>
            <span className="text-white text-xs font-medium mt-2 opacity-80">
              {Math.floor(Math.random() * 20) + 5}
            </span>
          </div>
        </div>

        {/* Property information overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
          <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1 tracking-tight">{property.title}</h2>
                <div className="flex items-center space-x-3 mb-2">
                  <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                    {property.price}
                  </p>
                  <div className="flex items-center bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    <Star size={16} className="text-amber-400 mr-1" fill="currentColor" />
                    <span className="text-white text-sm font-semibold">{property.rating}</span>
                  </div>
                </div>
                <p className="text-white/80 flex items-center text-lg">
                  <MapPin size={18} className="mr-2 text-blue-400" />
                  {property.location}
                </p>
              </div>
            </div>

            {/* Property specs */}
            <div className="flex items-center space-x-6 mb-4">
              <div className="flex items-center bg-white/10 backdrop-blur-md rounded-xl px-4 py-2 border border-white/20">
                <Bed size={20} className="mr-2 text-blue-400" />
                <span className="text-white font-semibold">{property.bedrooms}</span>
              </div>
              <div className="flex items-center bg-white/10 backdrop-blur-md rounded-xl px-4 py-2 border border-white/20">
                <Bath size={20} className="mr-2 text-green-400" />
                <span className="text-white font-semibold">{property.bathrooms}</span>
              </div>
              <div className="flex items-center bg-white/10 backdrop-blur-md rounded-xl px-4 py-2 border border-white/20">
                <Square size={20} className="mr-2 text-purple-400" />
                <span className="text-white font-semibold text-sm">{property.area}</span>
              </div>
            </div>

            {/* Expandable details */}
            {isExpanded && (
              <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-2xl mb-4">
                <p className="text-white/90 mb-4 leading-relaxed text-lg">{property.description}</p>
                <div className="mb-5">
                  <h4 className="font-bold text-white mb-3 flex items-center text-lg">
                    <Sparkles size={18} className="mr-2 text-amber-400" />
                    Amenities
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {property.amenities.map((amenity, index) => (
                      <span key={index} className="bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium border border-white/20">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button className="flex-1 flex items-center justify-center bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white px-6 py-4 rounded-2xl font-bold hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 transform hover:scale-105 shadow-xl text-lg">
                    <Phone size={20} className="mr-3" />
                    Call Now
                  </button>
                  <button className="flex-1 flex items-center justify-center bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 text-white px-6 py-4 rounded-2xl font-bold hover:from-emerald-500 hover:to-teal-400 transition-all duration-300 transform hover:scale-105 shadow-xl text-lg">
                    <Mail size={20} className="mr-3" />
                    Email
                  </button>
                </div>
              </div>
            )}

            <button 
              onClick={(e) => {e.stopPropagation(); toggleFullInfo(property.id);}}
              className="text-white font-bold text-lg hover:text-blue-300 transition-colors duration-300 flex items-center bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20"
            >
              {isExpanded ? 'Show Less' : 'More Details'}
              <ChevronLeft size={18} className={`ml-2 transform transition-transform duration-300 ${isExpanded ? 'rotate-90' : '-rotate-90'}`} />
            </button>
          </div>
        </div>

        {/* Navigation hints */}
        <div className="absolute right-6 top-1/2 transform -translate-y-1/2 flex flex-col items-center space-y-4 z-20 opacity-60">
          {currentPropertyIndex > 0 && (
            <div className="text-white text-center">
              <ArrowUp size={24} className="mx-auto mb-1 animate-bounce" />
              <span className="text-xs">Swipe up</span>
            </div>
          )}
          {currentPropertyIndex < properties.length - 1 && (
            <div className="text-white text-center">
              <ArrowDown size={24} className="mx-auto mb-1 animate-bounce" />
              <span className="text-xs">Swipe down</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  const HomePage = () => (
    <div 
      ref={containerRef}
      className="h-screen overflow-hidden bg-black"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <TikTokPropertyCard property={properties[currentPropertyIndex]} />
      
      {/* Property counter */}
      <div className="absolute top-16 right-6 bg-black/40 backdrop-blur-xl text-white px-4 py-2 rounded-full border border-white/20 z-30">
        <span className="text-sm font-semibold">
          {currentPropertyIndex + 1} of {properties.length}
        </span>
      </div>
    </div>
  );

  const SearchPage = () => (
    <div className="pb-24 bg-gradient-to-br from-slate-900 via-gray-900 to-black min-h-screen">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-gray-900 to-slate-800 border-b border-gray-700/50">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-4">Search Properties</h1>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <select 
              value={filters.type}
              onChange={(e) => setFilters({...filters, type: e.target.value})}
              className="p-4 bg-gray-800/80 backdrop-blur-md border border-gray-600/50 rounded-2xl text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 shadow-xl"
            >
              <option value="">All Types</option>
              <option value="rent">For Rent</option>
              <option value="sale">For Sale</option>
            </select>
            
            <select 
              value={filters.bedrooms}
              onChange={(e) => setFilters({...filters, bedrooms: e.target.value})}
              className="p-4 bg-gray-800/80 backdrop-blur-md border border-gray-600/50 rounded-2xl text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 shadow-xl"
            >
              <option value="">Any Bedrooms</option>
              <option value="1">1 Bedroom</option>
              <option value="2">2 Bedrooms</option>
              <option value="3">3+ Bedrooms</option>
            </select>
          </div>
          
          <input 
            type="text"
            placeholder="Location (e.g., Manhattan, Brooklyn)"
            value={filters.location}
            onChange={(e) => setFilters({...filters, location: e.target.value})}
            className="w-full p-4 bg-gray-800/80 backdrop-blur-md border border-gray-600/50 rounded-2xl text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 shadow-xl"
          />
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-300 text-lg">{filteredProperties.length} properties found</p>
          <Filter size={24} className="text-gray-500" />
        </div>
        <div className="grid gap-6">
          {filteredProperties.map(property => (
            <div key={property.id} className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-700/50 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]">
              <div className="relative h-64">
                <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-bold text-white">{property.title}</h3>
                  <p className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">{property.price}</p>
                </div>
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                  <div className="flex items-center">
                    <Star size={14} className="text-amber-400 mr-1" fill="currentColor" />
                    <span className="text-white text-sm font-semibold">{property.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const SavedPage = () => {
    const savedProps = properties.filter(p => savedProperties.has(p.id));
    
    return (
      <div className="pb-24 bg-gradient-to-br from-slate-900 via-gray-900 to-black min-h-screen">
        <div className="p-6 bg-gradient-to-r from-slate-900 via-gray-900 to-slate-800 border-b border-gray-700/50">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-red-400 via-pink-400 to-rose-400 bg-clip-text text-transparent mb-2">Saved Properties</h1>
          <p className="text-gray-300 text-lg">{savedProps.length} saved properties</p>
        </div>
        <div className="p-4">
          {savedProps.length === 0 ? (
            <div className="text-center py-32">
              <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-gray-700 to-gray-800 rounded-full flex items-center justify-center border-2 border-gray-600 shadow-2xl">
                <Heart size={48} className="text-gray-400" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">No saved properties yet</h3>
              <p className="text-gray-400 text-lg max-w-md mx-auto leading-relaxed">Start exploring and save your favorite properties to see them here!</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {savedProps.map(property => (
                <div key={property.id} className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-700/50 shadow-2xl">
                  <div className="relative h-64">
                    <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const ProfilePage = () => (
    <div className="pb-24 bg-gradient-to-br from-slate-900 via-gray-900 to-black min-h-screen">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-gray-900 to-slate-800 border-b border-gray-700/50">
        <div className="flex items-center space-x-6">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20">
            <User size={40} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">John Doe</h1>
            <p className="text-gray-300 text-lg">john.doe@email.com</p>
            <div className="flex items-center mt-2">
              <div className="w-3 h-3 bg-green-400 rounded-full mr-2 shadow-lg"></div>
              <span className="text-green-400 font-semibold">Online</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl p-6 rounded-3xl border border-gray-700/50 shadow-2xl">
          <h3 className="font-bold text-white mb-4 flex items-center text-xl">
            <Search size={20} className="mr-3 text-blue-400" />
            Search Preferences
          </h3>
          <p className="text-gray-300 text-lg">New York area • 2-3 bedrooms • $2000-$3000</p>
        </div>
        
        <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl p-6 rounded-3xl border border-gray-700/50 shadow-2xl">
          <h3 className="font-bold text-white mb-4 flex items-center text-xl">
            <Eye size={20} className="mr-3 text-green-400" />
            Recent Activity
          </h3>
          <p className="text-gray-300 text-lg">{savedProperties.size} properties saved</p>
          <p className="text-gray-300 text-lg">Last active today</p>
        </div>
        
        <div className="space-y-4">
          {[
            'Notification Settings',
            'Privacy Settings', 
            'Help & Support'
          ].map((item, index) => (
            <button key={index} className="w-full p-6 text-left bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl text-white text-lg hover:bg-gray-700/50 transition-all duration-300 transform hover:scale-[1.02] shadow-xl">
              {item}
            </button>
          ))}
          <button className="w-full p-6 text-left bg-gradient-to-r from-red-900/30 via-red-800/30 to-red-900/30 backdrop-blur-xl border border-red-500/30 rounded-3xl text-red-400 text-lg hover:bg-red-800/40 transition-all duration-300 transform hover:scale-[1.02] shadow-xl">
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'search':
        return <SearchPage />;
      case 'saved':
        return <SavedPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="max-w-md mx-auto bg-black min-h-screen relative overflow-hidden">
      {renderCurrentPage()}
      
      {/* Premium Bottom Navigation */}
      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md z-50">
        <div className="bg-black/80 backdrop-blur-2xl border-t border-gray-700/50 mx-4 mb-6 rounded-3xl shadow-2xl">
          <div className="flex justify-around py-4">
            {[
              { id: 'home', icon: Home, label: 'Home', gradient: 'from-blue-500 via-cyan-500 to-blue-600' },
              { id: 'search', icon: Search, label: 'Search', gradient: 'from-green-500 via-emerald-500 to-green-600' },
              { id: 'saved', icon: Bookmark, label: 'Saved', gradient: 'from-red-500 via-pink-500 to-red-600' },
              { id: 'profile', icon: User, label: 'Profile', gradient: 'from-purple-500 via-violet-500 to-purple-600' }
            ].map(({ id, icon: Icon, label, gradient }) => (
              <button
                key={id}
                onClick={() => setCurrentPage(id)}
                className={`flex flex-col items-center py-3 px-5 rounded-2xl transition-all duration-300 transform hover:scale-110 ${
                  currentPage === id 
                    ? `bg-gradient-to-r ${gradient} text-white shadow-2xl shadow-blue-500/25` 
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                <Icon size={26} className="mb-1" strokeWidth={2} />
                <span className="text-xs font-bold tracking-wide">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealEstateApp;