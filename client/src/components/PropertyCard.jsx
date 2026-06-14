import { Link } from 'react-router-dom';

const PropertyCard = ({ property, showActions = false, onEdit, onDelete }) => {
  const placeholderImage = 'https://placehold.co/400x250/1B5E20/FFC107?text=No+Image';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
      <img
        src={property.images?.[0] || placeholderImage}
        alt={property.title}
        className="w-full h-48 object-cover"
        onError={(e) => (e.target.src = placeholderImage)}
      />

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800 truncate">{property.title}</h3>
          <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded">
            {property.propertyType}
          </span>
        </div>

        <p className="text-gray-500 text-sm mb-2">
          {property.location?.city}, {property.location?.country}
        </p>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{property.description}</p>

        <p className="text-xl font-bold text-green-800 mb-3">
          ${Number(property.price).toLocaleString()}
        </p>

        {showActions ? (
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(property)}
              className="flex-1 bg-green-800 text-white py-2 rounded-md hover:bg-green-900 transition text-sm font-medium"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(property._id)}
              className="flex-1 bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition text-sm font-medium"
            >
              Delete
            </button>
          </div>
        ) : (
          <Link
            to={`/properties/${property._id}`}
            className="block text-center bg-green-800 text-white py-2 rounded-md hover:bg-green-900 transition text-sm font-medium"
          >
            View Details
          </Link>
        )}
      </div>
    </div>
  );
};

export default PropertyCard;