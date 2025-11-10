import React, { useEffect, useState } from "react";
import { Input, List, Divider, Button } from "antd";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../store/slice/productSlice";
import { GoHistory } from "react-icons/go";
const RECENT_SEARCH_KEY = "recentSearch";
const BASE_URL = `${import.meta.env.VITE_BACKEND_URL}/uploads`;

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchProducts());
    const stored = JSON.parse(localStorage.getItem(RECENT_SEARCH_KEY)) || [];
    setRecentSearches(stored);
  }, [dispatch]);

  const saveRecentSearch = (term) => {
    const updated = [term, ...recentSearches.filter((t) => t !== term)].slice(
      0,
      5
    );
    setRecentSearches(updated);
    localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(updated));
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (!value) {
      setSuggestions([]);
      return;
    }

    const matched =
      products?.data?.filter((p) => {
        const val = value.toLowerCase();

        return (
          p.product_name.toLowerCase().includes(val) ||
          p.category.toLowerCase().includes(val) ||
          p.product_code.toLowerCase().includes(val) ||
          p.description.toLowerCase().includes(val)
        );
      }) || [];


    setSuggestions(matched.slice(0, 5));
  };

  const handleSearch = () => {
    if (query.trim()) {
      saveRecentSearch(query.trim());
      navigate(`/collections?search=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleClickSuggestion = (product) => {
    saveRecentSearch(product.product_name);
    navigate(`/collections?search=${encodeURIComponent(product.product_name)}`);
  };

  const handleClickRecent = (term) => {
    setQuery(term);
    navigate(`/collections?search=${encodeURIComponent(term)}`);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem(RECENT_SEARCH_KEY);
  };

  return (
    <div className="p-6 mt-[200px] max-w-lg mx-auto  h-[88vh]">
      {/* Search Bar */}
      <Input.Search
        placeholder="Search products..."
        value={query}
        onChange={handleSearchChange}
        onSearch={handleSearch}
        size="large"
        allowClear
        className="rounded-xl shadow-md bg-white"
      />

      {/* Recent Searches */}
      {recentSearches.length > 0 && !query && (
        <div className="mt-6">
          <Divider className="text-gray-500 font-semibold">
            Recent
            <Button
              type="link"
              size="small"
              onClick={clearRecentSearches}
              className="float-right text-red-500 hover:text-red-600"
            >
              Clear
            </Button>
          </Divider>
          <List
            bordered
            className="rounded-lg overflow-hidden"
            dataSource={recentSearches}
            renderItem={(item) => (
              <List.Item
                onClick={() => handleClickRecent(item)}
                className="cursor-pointer hover:bg-gray-50 flex items-center gap-3 p-3 transition-colors"
              >
                <span className="text-gray-600">
                  <GoHistory />
                </span>
                <span className="text-gray-800 font-medium">{item}</span>
              </List.Item>
            )}
          />
        </div>
      )}

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="mt-6">
          {recentSearches.length > 0 && (
            <Divider className="text-gray-500 font-semibold">
              Suggestions
            </Divider>
          )}
          <List
            bordered
            className="rounded-lg overflow-hidden shadow-sm"
            dataSource={suggestions}
            renderItem={(item) => (
              <List.Item
                onClick={() => handleClickSuggestion(item)}
                className="cursor-pointer hover:bg-gray-50 flex items-center gap-4 p-3 transition-all"
              >
                <img
                  src={`${BASE_URL}/${item.images[0]}`}
                  alt={item.product_name}
                  className="w-12 h-12 object-cover rounded-lg shadow-sm"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/placeholder.png";
                  }}
                />
                <div className="flex flex-col">
                  <span className="text-gray-900 font-semibold">
                    {item.product_name}
                  </span>
                  {item.discount > 0 ? (
                    <span className="text-gray-500 text-sm">
                      <span className="line-through text-red-400">
                        ₹{item.price}
                      </span>{" "}
                      <span className="text-green-600 font-semibold">
                        ₹
                        {Math.round(
                          item.price - (item.price * item.discount) / 100
                        )}
                      </span>
                    </span>
                  ) : (
                    <span className="text-gray-500 text-sm">₹{item.price}</span>
                  )}
                </div>
              </List.Item>
            )}
          />
        </div>
      )}
    </div>
  );
}
