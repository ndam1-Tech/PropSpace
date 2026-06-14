import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import PropertyCard from '../components/PropertyCard';
import { LoadingSpinner, EmptyState, ErrorState } from '../components/StatusDisplay';

const MyListings = () => {
  const [properties, setProperties] = useState([]);
  const [status, setStatus] = useState('loading');
  const navigate = useNavigate();

  const fetchMyListings = async () => {
    setStatus('loading');
    try {
      const res = await api.get('/properties/my-listings');
      setProperties(res.data);
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  useEffect(() => {
    fetchMyListings();
  }, []);

  const handleEdit = (property) => {
    navigate(`/dashboard/edit/${property._id}`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;

    try {
      await api.delete(`/properties/${id}`);
      // Remove it from the list immediately without re-fetching everything
      setProperties((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete property');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 md:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-green-800">My Listings</h1>
        <button
          onClick={() => navigate('/dashboard/new')}
          className="bg-yellow-400 text-green-900 px-4 py-2 rounded-md font-semibold hover:bg-yellow-300 transition"
        >
          + Add New Property
        </button>
      </div>

      {status === 'loading' && <LoadingSpinner message="Loading your listings..." />}
      {status === 'error' && <ErrorState message="Failed to load your listings." onRetry={fetchMyListings} />}
      {status === 'success' && properties.length === 0 && (
        <EmptyState message="You haven't listed any properties yet." />
      )}
      {status === 'success' && properties.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              showActions={true}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyListings;