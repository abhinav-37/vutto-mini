import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const BikeDetails = () => {
  const [bike, setBike] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { id } = useParams();

  useEffect(() => {
    fetchBike();
  }, [id]);

  const fetchBike = async () => {
    try {
      const response = await axios.get(`/api/bikes/${id}`);
      setBike(response.data);
    } catch (error) {
      if (error.response?.status === 404) {
        setError('Bike not found');
      } else {
        setError('Failed to fetch bike details');
      }
      console.error('Error fetching bike:', error);
    } finally {
      setLoading(false);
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
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-lg">Loading bike details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">{error}</div>
        <Link to="/" className="btn btn-primary">
          Back to Listings
        </Link>
      </div>
    );
  }

  if (!bike) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-600 mb-4">Bike not found</div>
        <Link to="/" className="btn btn-primary">
          Back to Listings
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pt-5">
      <div className="mb-6">
        <Link to="/" className="text-blue-600 hover:text-blue-800">
          ← Back to Listings
        </Link>
      </div>

      <div className="card">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-5">
          <div>
            {bike.image_url ? (
              <>
                <img
                  src={bike.image_url}
                  alt={`${bike.brand} ${bike.model}`}
                  className="w-full h-80 object-cover rounded-lg"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextElementSibling.style.display = "flex";
                  }}
                />
                <div
                  className="w-full h-80 bg-gradient-to-br from-gray-100 to-gray-200 items-center justify-center rounded-lg"
                  style={{ display: "none" }}
                >
                  <svg
                    className="w-16 h-16 text-gray-400 mb-2"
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
                  <span className="text-gray-500 text-lg">
                    No Image Available
                  </span>
                </div>
              </>
            ) : (
              <div className="w-full h-80 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center rounded-lg">
                <div className="text-center">
                  <svg
                    className="w-16 h-16 text-gray-400 mb-2 mx-auto"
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
                  <span className="text-gray-500 text-lg">
                    No Image Available
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="card-body">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {bike.brand} {bike.model}
            </h1>

            <div className="text-3xl font-bold text-green-600 mb-6">
              {formatPrice(bike.price)}
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-600 block">Year</span>
                  <span className="font-semibold text-lg">{bike.year}</span>
                </div>
                <div>
                  <span className="text-gray-600 block">Kilometers Driven</span>
                  <span className="font-semibold text-lg">
                    {formatKilometers(bike.kilometers_driven)} km
                  </span>
                </div>
              </div>

              <div>
                <span className="text-gray-600 block">Location</span>
                <span className="font-semibold text-lg">{bike.location}</span>
              </div>

              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Seller Information
                </h3>
                <div>
                  <span className="text-gray-600 block">Name</span>
                  <span className="font-medium">{bike.seller_name}</span>
                </div>
                <div className="mt-2">
                  <span className="text-gray-600 block">Email</span>
                  <a
                    href={`mailto:${bike.seller_email}`}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    {bike.seller_email}
                  </a>
                </div>
              </div>

              <div className="border-t pt-4">
                <span className="text-gray-600 block">Listed on</span>
                <span className="font-medium">
                  {formatDate(bike.created_at)}
                </span>
                {bike.updated_at !== bike.created_at && (
                  <div className="mt-1">
                    <span className="text-gray-600 block">Last updated</span>
                    <span className="font-medium">
                      {formatDate(bike.updated_at)}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-4">
                <a
                  href={`mailto:${bike.seller_email}?subject=Interested in ${
                    bike.brand
                  } ${bike.model}&body=Hi ${
                    bike.seller_name
                  },%0A%0AI am interested in your ${bike.brand} ${
                    bike.model
                  } (${bike.year}) listed for ${formatPrice(
                    bike.price
                  )}.%0A%0APlease let me know if it's still available.%0A%0AThanks!`}
                  className="btn btn-primary w-full text-center"
                >
                  Contact Seller
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BikeDetails;
