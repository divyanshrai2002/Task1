import { useState, useEffect } from 'react';
import axios from 'axios';

import './App.css';

function App() {
  const [products, setProducts] = useState([]);  // State to store all products
  const [searchQuery, setSearchQuery] = useState('');  // State to store the search query
  const [filteredProducts, setFilteredProducts] = useState([]);  // Filtered products based on search
  const [savedProducts, setSavedProducts] = useState([]);  // State to store saved products from localStorage

  // Fetch products from API on component mount
  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then((response) => {
        setProducts(response.data);
        setFilteredProducts(response.data);  // Initially show all products
      })
      .catch((err) => {
        console.log(err);
      });

    // Load saved products from localStorage on component mount
    const saved = JSON.parse(localStorage.getItem('savedProducts')) || [];
    setSavedProducts(saved);
  }, []);

  // Handle search query change
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    // Filter products based on search query
    if (query) {
      const filtered = products.filter((product) =>
        product.title.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(products);  // If the search query is empty, show all products
    }
  };

  // Handle Save button click
  const handleSaveProduct = (product) => {
    // Add the product to savedProducts in state
    setSavedProducts((prevSaved) => {
      const newSaved = [...prevSaved, product];
      // Save to localStorage
      localStorage.setItem('savedProducts', JSON.stringify(newSaved));
      return newSaved;
    });
  };

  return (
    <div className="bg-amber-100 min-h-screen p-8">
      <h1 className="m-1 p-2 bg-red-300 rounded text-white text-xl hover:underline font-semibold text-center mb-8">
        Product List
      </h1>

      {/* Search Box */}
      <div className="mb-4 text-center">
        <input
          type="text"
          placeholder="Search for products..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="p-2 w-1/2 rounded border border-gray-300"
        />
      </div>

      {/* Displaying Filtered Products */}
      <div className="flex flex-wrap justify-center gap-8">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-lg shadow-lg hover:shadow-2xl transition-all w-72">
            {/* Product Image */}
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-48 object-cover rounded-t-lg mb-4"
            />

            {/* Product Title */}
            <h3 className="text-base font-semibold text-gray-800 mb-2">{product.title}</h3>

            {/* Product Description */}
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">{product.description}</p>

            {/* Product Price */}
            <p className="text-xl font-bold text-red-500 mb-4">${product.price}</p>

            {/* Save Button */}
            <button
              className="py-2 px-4 bg-green-500 text-white rounded-lg hover:bg-green-700"
              onClick={() => handleSaveProduct(product)}
            >
              Save
            </button>
          </div>
        ))}
      </div>

      {/* Displaying Saved Products */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-center mb-4">Saved Products</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {savedProducts.map((product, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow-lg hover:shadow-2xl transition-all w-72">
              {/* Product Image */}
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-cover rounded-t-lg mb-4"
              />

              {/* Product Title */}
              <h3 className="text-base font-semibold text-gray-800 mb-2">{product.title}</h3>

              {/* Product Description */}
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{product.description}</p>

              {/* Product Price */}
              <p className="text-xl font-bold text-red-500 mb-4">${product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;


