import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const MyListings = () => {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchMyBikes();
  }, []);

  const fetchMyBikes = async () => {
    try {
      const response = await axios.get('/api/bikes');
      const myBikes = response.data.filter(bike => bike.seller_id === user.id);
      setBikes(myBikes);
    } catch (error) {
      setError('Failed to fetch your listings');
      console.error('Error fetching bikes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (bikeId) => {
    if (!window.confirm('Are you sure you want to delete this bike listing?')) {
      return;
    }

    setDeleteLoading(bikeId);
    try {
      await axios.delete(`/api/bikes/${bikeId}`);
      setBikes(bikes.filter(bike => bike.id !== bikeId));
    } catch (error) {
      alert('Failed to delete bike listing');
      console.error('Error deleting bike:', error);
    } finally {
      setDeleteLoading(null);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const formatKilometers = (km) => {
    return new Intl.NumberFormat('en-IN').format(km);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-lg">Loading your listings...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">{error}</div>
        <button 
          onClick={fetchMyBikes}
          className="btn btn-primary"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Listings</h1>
        <Link to="/add-bike" className="btn btn-primary">
          Add New Bike
        </Link>
      </div>

      {bikes.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-600 mb-4">
            You haven't listed any bikes yet.
          </div>
          <Link to="/add-bike" className="btn btn-primary">
            List Your First Bike
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-4 text-gray-600">
            {bikes.length} listing{bikes.length !== 1 ? "s" : ""}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bikes.map((bike) => (
              <div key={bike.id} className="card p-5">
                <div className="aspect-w-16 aspect-h-9">
                  {bike.image_url ? (
                    <>
                      <img
                        src={bike.image_url}
                        alt={`${bike.brand} ${bike.model}`}
                        className="w-full h-48 object-cover"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.nextElementSibling.style.display = "flex";
                        }}
                      />
                      <div
                        className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 items-center justify-center"
                        style={{ display: "none" }}
                      >
                        <svg
                          className="w-12 h-12 text-gray-400 mb-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        <span className="text-gray-500">No Image</span>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <div className="text-center">
                        <svg
                          className="w-12 h-12 text-gray-400 mb-2 mx-auto"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        <span className="text-gray-500">No Image</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="card-body">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {bike.brand} {bike.model}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Year:</span>
                      <span className="font-medium">{bike.year}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Kilometers:</span>
                      <span className="font-medium">
                        {formatKilometers(bike.kilometers_driven)} km
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location:</span>
                      <span className="font-medium">{bike.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Listed:</span>
                      <span className="font-medium">
                        {formatDate(bike.created_at)}
                      </span>
                    </div>
                  </div>

                  <div className="text-2xl font-bold text-green-600 mb-4">
                    {formatPrice(bike.price)}
                  </div>

                  <div className="flex gap-2">
                    <Link
                      to={`/bikes/${bike.id}`}
                      className="btn btn-secondary flex-1 text-center"
                    >
                      View
                    </Link>
                    <Link
                      to={`/edit-bike/${bike.id}`}
                      className="btn btn-primary flex-1 text-center"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(bike.id)}
                      disabled={deleteLoading === bike.id}
                      className="btn btn-danger"
                    >
                      {deleteLoading === bike.id ? "..." : "Delete"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MyListings;
