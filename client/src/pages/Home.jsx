import { useState, useEffect } from 'react';
import api from '../api/axios';
import PropertyCard from '../components/PropertyCard';
import { LoadingSpinner, EmptyState, ErrorState } from '../components/StatusDisplay';

const Home = () => {
  const [properties, setProperties] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [filters, setFilters] = useState({ city: '', minPrice: '', maxPrice: '', propertyType: '' });

  const fetchProperties = async () => {
    setStatus('loading');
    try {
      const params = {};
      if (filters.city) params.city = filters.city;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.propertyType) params.propertyType = filters.propertyType;

      const res = await api.get('/properties', { params });
      setProperties(res.data);
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  // Run once when the page first loads
  useEffect(() => {
    fetchProperties();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProperties();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-green-800 text-white py-10 px-6 text-center">
        <h1 className="text-3xl font-bold text-yellow-400 mb-2">Find Your Next Property</h1>
        <p className="text-green-100">Browse apartments, houses, and studios for rent or sale</p>
      </div>

      {/* Filter Sidebar / Bar */}
      <form
        onSubmit={handleSearch}
        className="bg-white shadow-md p-4 mx-4 md:mx-8 -mt-6 rounded-lg relative z-10 grid grid-cols-1 md:grid-cols-5 gap-3"
      >
        <input
          type="text"
          name="city"
          value={filters.city}
          onChange={handleFilterChange}
          placeholder="City"
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-700"
        />
        <input
          type="number"
          name="minPrice"
          value={filters.minPrice}
          onChange={handleFilterChange}
          placeholder="Min Price"
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-700"
        />
        <input
          type="number"
          name="maxPrice"
          value={filters.maxPrice}
          onChange={handleFilterChange}
          placeholder="Max Price"
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-700"
        />
        <select
          name="propertyType"
          value={filters.propertyType}
          onChange={handleFilterChange}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-700"
        >
          <option value="">All Types</option>
          <option value="Apartment">Apartment</option>
          <option value="House">House</option>
          <option value="Studio">Studio</option>
        </select>
        <button
          type="submit"
          className="bg-green-800 text-white rounded-md px-4 py-2 font-semibold hover:bg-green-900 transition"
        >
          Search
        </button>
      </form>

      {/* Results */}
      <div className="px-4 md:px-8 py-8">
        {status === 'loading' && <LoadingSpinner message="Loading properties..." />}
        {status === 'error' && <ErrorState message="Failed to load properties." onRetry={fetchProperties} />}
        {status === 'success' && properties.length === 0 && (
          <EmptyState message="No properties match your search." />
        )}
        {status === 'success' && properties.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;