import React, { useEffect, useState } from "react";
import { axiosInstance } from "../lib/axios";
import { ToastContainer, toast } from "react-toastify";
import {
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiPackage,
  FiCheckCircle,
  FiXCircle,
  FiAlertTriangle,
} from "react-icons/fi";
import Modal from "../components/Modal";

const ProductLists = () => {
  const categories = [
    "Vegetables",
    "Fruits & Nuts",
    "Dairy & creams",
    "Packages Food",
    "Staples",
  ];

  const [products, setProducts] = useState([]); 
  const [loading, setLoading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    productName: "",
    price: "",
    oldPrice: 0,
    category: "Vegetables",
    isActive: true,
    description: "",
  });

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);


  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/get");
      const data = Array.isArray(res.data) ? res.data : res.data.products || [];
      setProducts(data);
    } catch (err) {
      toast.error("Failed to fetch products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axiosInstance.patch(`/update/${editingId}`, formData);
        toast.success("Product updated successfully");
      } else {
        await axiosInstance.post("/create", formData);
        toast.success("Product created successfully");
      }
      setIsModalOpen(false);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  const handleFinalDelete = async () => {
    if (!productToDelete) return;
    try {
      await axiosInstance.delete(`/delete/${productToDelete._id}`);
      toast.success("Product deleted successfully");
      setProducts((prev) => prev.filter((p) => p._id !== productToDelete._id));
      setIsDeleteModalOpen(false);
      setProductToDelete(null);
    } catch (err) {
      console.log(err)
      toast.error("Failed to delete product");
    }
  };


  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const openFormModal = (product = null) => {
    if (product) {
      setFormData({ ...product });
      setEditingId(product._id);
    } else {
      setFormData({
        productName: "",
        price: "",
        oldPrice: 0,
        category: "Vegetables",
        isActive: true,
        description: "",
      });
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const openDeleteModal = (product) => {
    setProductToDelete(product);
    setIsDeleteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <ToastContainer position="top-right" />

      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col bg-gray-100 md:flex-row justify-between items-center mb-8 gap-4">
          <div >
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
              <FiPackage className="text-pink-600" /> Product Management
            </h1>
            <p className="text-gray-500">
              Manage a products 
            </p>
          </div>
          <button
            onClick={() => openFormModal()}
            className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-lg active:scale-95"
          >
            <FiPlus /> New Product
          </button>
        </header>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                  Product
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                  Category
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                  Price
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                     Description
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-20 text-gray-400">
                    Loading...
                  </td>
                </tr>
              ) : products.length > 0 ? (
                products.map((product) => (
                  <tr
                    key={product._id}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-4 font-semibold text-gray-800">
                      {product.productName}
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-pink-50 text-orange-800 text-[11px] px-2 py-1 rounded-md font-bold uppercase tracking-wider">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-900 font-bold">
                        ${product.price}
                      </div>
                      {product.oldPrice > 0 && (
                        <div className="text-xs text-gray-400 line-through">
                          ${product.oldPrice}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {product.isActive ? (
                        <span className="flex items-center gap-1 text-emerald-600 text-sm font-medium">
                          <FiCheckCircle /> Active
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-gray-400 text-sm font-medium">
                          <FiXCircle /> Inactive
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {product.description || "No description provided."}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => openFormModal(product)}
                        className="p-2 text-green-600 cursor-pointer rounded-lg transition-colors"
                      >
                        <FiEdit2 size={18} />
                      </button>
                      <button
                        onClick={() => openDeleteModal(product)}
                        className="p-2 text-red-500 cursor-pointer rounded-lg transition-colors"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-20 text-gray-400">
                    product is empty.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/*Modal */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={editingId ? "Edit Product Details" : "Create New Product"}
        >
          <form onSubmit={handleSubmit} className="space-y-4 py-2">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Product Name
              </label>
              <input
                type="text"
                name="productName"
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-pink-500 outline-none transition-all"
                value={formData.productName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Price 
                </label>
                <input
                  type="number"
                  name="price"
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-pink-500"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Old Price 
                </label>
                <input
                  type="number"
                  name="oldPrice"
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-pink-500"
                  value={formData.oldPrice}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Category
              </label>
              <select
                name="category"
                className="w-full border border-gray-300 rounded-xl p-3 bg-white outline-none focus:ring-2 focus:ring-pink-500"
                value={formData.category}
                onChange={handleInputChange}
              >
                {categories.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Description
              </label>
              <textarea
                name="description"
                rows="3"
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-pink-500"
                value={formData.description}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <input
                type="checkbox"
                name="isActive"
                id="activeStatus"
                className="w-5 h-5 accent-pink-600"
                checked={formData.isActive}
                onChange={handleInputChange}
              />
              <label
                htmlFor="activeStatus"
                className="text-sm font-semibold text-gray-700"
              >
                Active or Inactive
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-pink-100 transition-all active:scale-95"
            >
              {editingId ? "Save Changes" : "Create Product"}
            </button>
          </form>
        </Modal>
      )}

      {/* 2. Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <Modal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          title="Confirm Deletion"
        >
          <div className="text-center py-4">
            <div className="w-15 h-15 bg-red-50 text-red-800 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-sm">
              <FiAlertTriangle size={36} />
            </div>
            <h2 className="text-lg font-semibold text-gray-800">
              Are you absolutely sure?
            </h2>
            <p className="text-gray-500 mt-2 px-6">
              You are about to delete{" "}
              <span className="font-bold text-sm text-gray-800 underline">
                "{productToDelete?.productName}"
              </span>
              . This will remove the item permanently.
            </p>

            <div className="flex justify-center gap-3 mt-4">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className=" px-4 py-2 bg-gray-100 cursor-pointer hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors"
              >
                Go Back
              </button>
              <button
                onClick={handleFinalDelete}
                className=" px-2 py-2 bg-red-800 cursor-pointer hover:bg-red-700 text-white font-bold rounded-xl shadow-lg shadow-red-100 transition-all active:scale-95"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ProductLists;
