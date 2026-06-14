import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import InputField from '../components/InputField';
import { LoadingSpinner } from '../components/StatusDisplay';

const emptyForm = {
  title: '',
  description: '',
  price: '',
  city: '',
  country: '',
  propertyType: 'Apartment',
  images: '', // comma-separated URLs in the form, converted to an array on submit
};

const PropertyForm = () => {
  const { id } = useParams(); // present only when editing
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(isEditMode);
  const [serverError, setServerError] = useState('');

  // If editing, fetch the existing property and pre-fill the form
  useEffect(() => {
    if (!isEditMode) return;

    const fetchProperty = async () => {
      try {
        const res = await api.get(`/properties/${id}`);
        const p = res.data;
        setFormData({
          title: p.title,
          description: p.description,
          price: p.price,
          city: p.location?.city || '',
          country: p.location?.country || '',
          propertyType: p.propertyType,
          images: (p.images || []).join(', '),
        });
      } catch (err) {
        setServerError('Failed to load property data.');
      } finally {
        setPageLoading(false);
      }
    };

    fetchProperty();
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.price || Number(formData.price) <= 0) newErrors.price = 'Enter a valid price';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.country.trim()) newErrors.country = 'Country is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validate()) return;

    const payload = {
      title: formData.title,
      description: formData.description,
      price: Number(formData.price),
      location: { city: formData.city, country: formData.country },
      propertyType: formData.propertyType,
      images: formData.images
        ? formData.images.split(',').map((url) => url.trim()).filter(Boolean)
        : [],
    };

    setLoading(true);
    try {
      if (isEditMode) {
        await api.put(`/properties/${id}`, payload);
      } else {
        await api.post('/properties', payload);
      }
      navigate('/my-listings');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to save property.');
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) return <LoadingSpinner message="Loading property..." />;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 flex justify-center">
      <div className="bg-white rounded-lg shadow-md w-full max-w-2xl p-8">
        <h2 className="text-2xl font-bold text-green-800 mb-6">
          {isEditMode ? 'Edit Property' : 'Add New Property'}
        </h2>

        {serverError && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md mb-4">{serverError}</div>
        )}

        <form onSubmit={handleSubmit}>
          <InputField
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Modern 2-bedroom apartment"
            required
            error={errors.title}
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              placeholder="Describe the property..."
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-700 ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
          </div>

          <InputField
            label="Price ($)"
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="50000"
            required
            error={errors.price}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-4">
            <InputField
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Buea"
              required
              error={errors.city}
            />
            <InputField
              label="Country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              placeholder="Cameroon"
              required
              error={errors.country}
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
            <select
              name="propertyType"
              value={formData.propertyType}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-700"
            >
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Studio">Studio</option>
            </select>
          </div>

          <InputField
            label="Image URLs (comma-separated)"
            name="images"
            value={formData.images}
            onChange={handleChange}
            placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
          />

          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={() => navigate('/my-listings')}
              className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-md font-semibold hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-green-800 text-white py-2.5 rounded-md font-semibold hover:bg-green-900 transition disabled:opacity-50"
            >
              {loading ? 'Saving...' : isEditMode ? 'Update Property' : 'Create Property'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PropertyForm;