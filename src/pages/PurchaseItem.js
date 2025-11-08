import axios from 'axios';
import React, { useState } from 'react'

const PurchaseItem = () => {
    const [items, setItems] = useState([]);
    const [message, setMessage] = useState('');

    const fetchItems = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/getAllInventory');
            setItems(response.data.data || []);
        } catch (error) {
            console.error(error?.response?.data?.message || error.message);
            setMessage(error?.response?.data?.message || error.message);
        } finally {
            setTimeout(() => setMessage(""), 3000);
        }
    };

    const handlePurchase = async (id) => {
        try {
            const data = {
                itemId: id,
                username: "testuser",
                brand: items.find(item => item._id === id).brand,
                item: items.find(item => item._id === id).item,
                quantity: 1
            }
            const response = await axios.post(`http://localhost:8000/api/purchaseInventory`, data);
            setMessage(response.data.message);
            fetchItems();
        } catch (error) {
            console.error(error?.response?.data?.message || error.message);
            setMessage(error?.response?.data?.message || error.message);
        } finally {
            setTimeout(() => setMessage(""), 3000);
        }
    }

    React.useEffect(() => {
        fetchItems();
    }, []);

    return (
        <div className="flex flex-col items-center mt-10 px-4">
            <h2 className="text-3xl font-bold text-blue-600 mb-6">Inventories</h2>
            {message && <p className="mb-4 text-red-500">{message}</p>}

            {items.length === 0 ? (
                <p className="text-gray-600">No items available.</p>
            ) : (
                <div className="overflow-x-auto w-full max-w-4xl shadow-lg rounded-lg border border-gray-200 bg-white">
                    <table className="min-w-full text-sm text-left text-gray-700">
                        <thead className="bg-blue-600 text-white">
                            <tr>
                                <th className="px-6 py-3">#</th>
                                <th className="px-6 py-3">Brand</th>
                                <th className="px-6 py-3">Item Name</th>
                                <th className="px-6 py-3">Warranty</th>
                                <th className="px-6 py-3">Batch No</th>
                                <th className="px-6 py-3">Available</th>
                                <th className="px-6 py-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item, index) => (
                                <tr
                                    key={item._id}
                                    className={`${index % 2 === 0 ? "bg-gray-50" : "bg-white"
                                        } hover:bg-blue-50 transition`}
                                >
                                    <td className="px-6 py-3 font-medium">{index + 1}</td>
                                    <td className="px-6 py-3">{item.brand}</td>
                                    <td className="px-6 py-3">{item.item}</td>
                                    <td className="px-6 py-3">{item.warranty}</td>
                                    <td className="px-6 py-3">{item.batchNo}</td>
                                    <td className="px-6 py-3">{item.quantity}</td>
                                    <td className="px-6 py-3 flex justify-center gap-3">
                                        <button
                                            onClick={() => handlePurchase(item._id)}
                                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm transition"
                                            // disabled={item.quantity === 0}
                                        >
                                            Purchase
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default PurchaseItem
