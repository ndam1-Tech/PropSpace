import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import { LoadingSpinner, ErrorState } from '../components/StatusDisplay';

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [status, setStatus] = useState('loading');

  const fetchProperty = async () => {
    setStatus('loading');
    try {
      const res = await api.get(`/properties/${id}`);
      setProperty(res.data);
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  useEffect(() => {
    fetchProperty();
  }, [id]);

  if (status === 'loading') return <LoadingSpinner message="Loading property details..." />;
  if (status === 'error')
    return <ErrorState message="Property not found or failed to load." onRetry={fetchProperty} />;

  const placeholderImage = 'https://placehold.co/800x500/1B5E20/FFC107?text=No+Image';

  return (
    <div className="min-h-screen bg-gray-50 px-4 md:px-8 py-8">
      <Link to="/" className="text-green-800 hover:underline text-sm mb-4 inline-block">
        ← Back to listings
      </Link>

      <div className="bg-white rounded-lg shadow-md overflow-hidden max-w-3xl mx-auto">
        <img
          src={property.images?.[0] || placeholderImage}
          alt={property.title}
          className="w-full h-72 object-cover"
          onError={(e) => (e.target.src = placeholderImage)}
        />

        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h1 className="text-2xl font-bold text-gray-800">{property.title}</h1>
            <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded">
              {property.propertyType}
            </span>
          </div>

          <p className="text-gray-500 mb-4">
            {property.location?.city}, {property.location?.country}
          </p>

          <p className="text-3xl font-bold text-green-800 mb-4">
            ${Number(property.price).toLocaleString()}
          </p>

          <h3 className="font-semibold text-gray-700 mb-1">Description</h3>
          <p className="text-gray-600 mb-4 whitespace-pre-line">{property.description}</p>

          {property.owner?.username && (
            <p className="text-sm text-gray-400 border-t pt-3">
              Listed by {property.owner.username}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;