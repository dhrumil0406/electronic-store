import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const [message, setMessage] = useState('');
    const [filteredItems, setFilteredItems] = useState([]);
    const [activeFilter, setActiveFilter] = useState('');

    // Fetch all inventory items
    const fetchItems = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/getAllInventory');
            const data = response.data.data || [];
            setItems(data);
            setFilteredItems(data);
        } catch (error) {
            console.error(error?.response?.data?.message || error.message);
            setMessage(error?.response?.data?.message || error.message);
        } finally {
            setTimeout(() => setMessage(""), 3000);
        }
    };

    // Delete item
    const handleDelete = async (id) => {
        try {
            const response = await axios.delete(`http://localhost:8000/api/deleteInventory/${id}`);
            const updatedItems = items.filter((item) => item._id !== id);
            setItems(updatedItems);
            setFilteredItems(updatedItems);
            setMessage(response.data.message);
        } catch (error) {
            console.error(error?.response?.data?.message || error.message);
            setMessage(error?.response?.data?.message || error.message);
        } finally {
            setTimeout(() => setMessage(""), 3000);
        }
    };

    // Navigate to edit page
    const handleEdit = (id) => {
        navigate(`/editItem/${id}`);
    };

    // Filters using APIs
    const handleFilter = async (type) => {
        setActiveFilter(type);

        try {
            let response;
            if (type === "Brand") {
                response = await axios.get("http://localhost:8000/api/getInventoryByBrand");
            } else if (type === "Item") {
                response = await axios.get("http://localhost:8000/api/getInventoryByItem");
            }

            if (response?.data?.data) {
                setFilteredItems(response.data.data);
            }
        } catch (error) {
            console.error(error?.response?.data?.message || error.message);
            setMessage(error?.response?.data?.message || error.message);
        } finally {
            setTimeout(() => setMessage(""), 3000);
        }
    };

    // Reset filter
    const handleRefresh = () => {
        setFilteredItems(items);
        setActiveFilter('');
    };

    useEffect(() => {
        fetchItems();
    }, []);

    return (
        <div className="flex flex-col items-center mt-10 px-4">
            <h2 className="text-3xl font-bold text-blue-600 mb-4">Inventories</h2>

            {/* ✅ Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-6">
                {['Brand', 'Item'].map((filter) => (
                    <button
                        key={filter}
                        onClick={() => handleFilter(filter)}
                        className={`px-4 py-2 rounded-md font-semibold border transition ${activeFilter === filter
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-blue-600 border-blue-400 hover:bg-blue-50'
                            }`}
                    >
                        {filter}
                    </button>
                ))}

                <button
                    onClick={handleRefresh}
                    className="px-4 py-2 rounded-md font-semibold border border-green-500 text-green-600 hover:bg-green-50 transition"
                >
                    Refresh
                </button>
            </div>

            {message && <p className="mb-4 text-red-500">{message}</p>}

            {filteredItems.length === 0 ? (
                <p className="text-gray-600">No items available.</p>
            ) : (
                <div className="overflow-x-auto w-full max-w-4xl shadow-lg rounded-lg border border-gray-200 bg-white">
                    <table className="min-w-full text-sm text-left text-gray-700">
                        <thead className="bg-blue-600 text-white">
                            <tr>
                                <th className="px-6 py-3">#</th>
                                {activeFilter !== 'Item' && <th className="px-6 py-3">Brand</th>}
                                {activeFilter !== 'Brand' && <th className="px-6 py-3">Item Name</th>}
                                {(activeFilter !== 'Brand' && activeFilter !== 'Item') && <th className="px-6 py-3">Warranty</th>}
                                {(activeFilter !== 'Brand' && activeFilter !== 'Item') && <th className="px-6 py-3">Batch No</th>}
                                <th className="px-6 py-3">Quantity</th>
                                {(activeFilter !== 'Brand' && activeFilter !== 'Item') && <th className="px-6 py-3 text-center">Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {filteredItems.map((item, index) => (
                                <tr
                                    key={item._id}
                                    className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                                        } hover:bg-blue-50 transition`}
                                >
                                    <td className="px-6 py-3 font-medium">{index + 1}</td>
                                    {activeFilter !== 'Item' && <td className="px-6 py-3">{item.brand}</td>}
                                    {activeFilter !== 'Brand' && <td className="px-6 py-3">{item.item}</td>}
                                    {(activeFilter !== 'Brand' && activeFilter !== 'Item') && <td className="px-6 py-3">{item.warranty}</td>}
                                    {(activeFilter !== 'Brand' && activeFilter !== 'Item') && <td className="px-6 py-3">{item.batchNo}</td>}
                                    <td className="px-6 py-3">{item.quantity}</td>
                                    {(activeFilter !== 'Brand' && activeFilter !== 'Item') && <td className="px-6 py-3 flex justify-center gap-3">
                                        <button
                                            onClick={() => handleEdit(item._id)}
                                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm transition"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item._id)}
                                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm transition"
                                        >
                                            Delete
                                        </button>
                                    </td>}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Home;
