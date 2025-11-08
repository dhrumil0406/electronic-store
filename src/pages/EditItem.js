import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditItem = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        brand: "",
        item: "",
        warranty: "",
        batchNo: "",
        quantity: ""
    });

    useEffect(() => {
        const fetchItem = async () => {
            try {
                const response = await axios.get(`http://localhost:8000/api/getInventoryById/${id}`);
                const itemData = response.data.data;
                setFormData({
                    brand: itemData.brand,
                    item: itemData.item,
                    warranty: itemData.warranty,
                    batchNo: itemData.batchNo,
                    quantity: itemData.quantity
                });
            } catch (error) {
                console.log(error?.response?.data?.message || error.message);
            }
        };
        fetchItem();
    }, [id]);


    const [loading, setLoading] = React.useState(false);
    const [message, setMessage] = React.useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(async () => {
            try {
                const response = await axios.put(`http://localhost:8000/api/updateInventory/${id}`, formData);
                setMessage(response.data.message);
                setFormData({
                    brand: "",
                    item: "",
                    warranty: "",
                    batchNo: "",
                    quantity: ""
                });
            } catch (error) {
                console.log(error?.response?.data?.message || error.message);
                setMessage(error?.response?.data?.message || error.message);
            } finally {
                setLoading(false);
                setTimeout(() => setMessage(""), 3000);
                setTimeout(() => navigate("/"), 2000);
            }
        }, 2000);
    }
    return (
        <div className="flex justify-center items-center mt-10">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md border border-gray-100">
                <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Edit Item</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                    {message && (
                        <p
                            className={`text-center mt-4 ${message.startsWith("✅") ? "text-green-600" : "text-red-600"
                                }`}
                        >
                            {message}
                        </p>
                    )}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Name</label>
                        <input
                            type="text"
                            name="brand"
                            value={formData.brand}
                            onChange={handleChange}
                            placeholder="Enter Brand Name"
                            required
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Item Name</label>
                        <input
                            type="text"
                            name="item"
                            value={formData.item}
                            onChange={handleChange}
                            placeholder="Enter Item Name"
                            required
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Warranty</label>
                        <input
                            type="text"
                            name="warranty"
                            value={formData.warranty}
                            onChange={handleChange}
                            placeholder="Enter Warranty(in years)"
                            required
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">BatchNo</label>
                        <input
                            type="text"
                            name="batchNo"
                            value={formData.batchNo}
                            onChange={handleChange}
                            placeholder="Enter Batch No"
                            required
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Quantity</label>
                        <input
                            type="number"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            placeholder="Enter Quantity"
                            required
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex gap-3">
                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`flex-1 ${loading ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"
                                } text-white font-semibold py-2 rounded-md transition`}
                        >
                            {loading
                                ? "Submitting..."
                                : "Edit Item"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EditItem
