import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AddBike = () => {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    price: '',
    kilometers_driven: '',
    location: '',
    image_url: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.brand || !formData.model || !formData.year || !formData.price || 
        !formData.kilometers_driven || !formData.location) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    if (parseInt(formData.year) < 1900 || parseInt(formData.year) > new Date().getFullYear() + 1) {
      setError('Please enter a valid year');
      setLoading(false);
      return;
    }

    if (parseFloat(formData.price) <= 0) {
      setError('Price must be greater than 0');
      setLoading(false);
      return;
    }

    if (parseInt(formData.kilometers_driven) < 0) {
      setError('Kilometers driven cannot be negative');
      setLoading(false);
      return;
    }

    try {
      const dataToSubmit = {
        ...formData,
        year: parseInt(formData.year),
        price: parseFloat(formData.price),
        kilometers_driven: parseInt(formData.kilometers_driven)
      };

      await axios.post('/api/bikes', dataToSubmit);
      navigate('/my-listings');
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to add bike');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sell Your Bike</h1>
          <p className="text-gray-600">List your bike and connect with potential buyers</p>
        </div>

        <div className="card">
          <div className="p-8">
            {error && (
              <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="brand" className="block text-sm font-semibold text-gray-700 mb-2">
                  Brand *
                </label>
                <input
                  type="text"
                  id="brand"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., Honda, Yamaha, TVS"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="model" className="form-label">
                  Model *
                </label>
                <input
                  type="text"
                  id="model"
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., Activa, FZ, Apache"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-group">
                <label htmlFor="year" className="form-label">
                  Year *
                </label>
                <input
                  type="number"
                  id="year"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., 2020"
                  min="1900"
                  max={new Date().getFullYear() + 1}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="price" className="form-label">
                  Price (₹) *
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., 45000"
                  min="0"
                  step="1"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="kilometers_driven" className="form-label">
                Kilometers Driven *
              </label>
              <input
                type="number"
                id="kilometers_driven"
                name="kilometers_driven"
                value={formData.kilometers_driven}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g., 15000"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="location" className="form-label">
                Location *
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g., Mumbai, Maharashtra"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="image_url" className="form-label">
                Image URL (Optional)
              </label>
              <input
                type="url"
                id="image_url"
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
                className="form-input"
                placeholder="https://example.com/bike-image.jpg"
              />
              <p className="text-sm text-gray-500 mt-1">
                Provide a direct link to an image of your bike
              </p>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary flex-1"
              >
                {loading ? 'Adding Bike...' : 'Add Bike'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    </div>
  );
};

export default AddBike;
