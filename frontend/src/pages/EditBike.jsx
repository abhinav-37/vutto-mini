import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const EditBike = () => {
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
  const [initialLoading, setInitialLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchBike();
  }, [id]);

  const fetchBike = async () => {
    try {
      const response = await axios.get(`/api/bikes/${id}`);
      const bike = response.data;
      setFormData({
        brand: bike.brand,
        model: bike.model,
        year: bike.year.toString(),
        price: bike.price.toString(),
        kilometers_driven: bike.kilometers_driven.toString(),
        location: bike.location,
        image_url: bike.image_url || ''
      });
    } catch (error) {
      setError('Failed to fetch bike details');
      console.error('Error fetching bike:', error);
    } finally {
      setInitialLoading(false);
    }
  };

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

      await axios.put(`/api/bikes/${id}`, dataToSubmit);
      navigate('/my-listings');
    } catch (error) {
      if (error.response?.status === 403) {
        setError('You are not authorized to edit this bike');
      } else if (error.response?.status === 404) {
        setError('Bike not found');
      } else {
        setError(error.response?.data?.error || 'Failed to update bike');
      }
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="text-center py-12">
        <div className="text-lg">Loading bike details...</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <div className="card-body">
          <h2 className="text-3xl font-bold text-center mb-6">Edit Your Bike</h2>
          
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-group">
                <label htmlFor="brand" className="form-label">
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
                {loading ? 'Updating Bike...' : 'Update Bike'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/my-listings')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditBike;
