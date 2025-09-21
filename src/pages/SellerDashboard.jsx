"use client";

import { useState, useEffect } from "react";
import {
  HomeIcon,
  CubeIcon,
  ShoppingBagIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon,
  DocumentArrowUpIcon,
  ExclamationTriangleIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  PhotoIcon,
  ChevronDownIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";

// SidebarNav Component
import ThemeToggle from "../components/ThemeToggle";
import SidebarNav from "../components/SideBarNav";
// StatCard Component
import StatCard from "../components/StatCard";

// VerificationPrompt Component
import VerificationPrompt from "../components/VerificationPrompt";

// ProductTable Component
import ProductTable from "../components/ProductTable";

// OrderTable Component
import OrderTable from "../components/OrderTable";
// ProductModal Component
import ProductModal from "../components/ProductModal";

// Main App Component
export default function SellerDashboard() {
  const [isVerified, setIsVerified] = useState(false);
  const [currentPage, setCurrentPage] = useState("Dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Mock data
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Organic Tomatoes",
      price: 4.99,
      inventory: 25,
      image: "/organic-tomatoes.png",
      description: "Fresh organic tomatoes from local farm",
    },
    {
      id: 2,
      name: "Artisan Bread",
      price: 6.5,
      inventory: 3,
      image: "/artisan-bread.png",
      description: "Handcrafted sourdough bread",
    },
    {
      id: 3,
      name: "Local Honey",
      price: 12.99,
      inventory: 15,
      image: "/local-honey-jar.jpg",
      description: "Pure wildflower honey from local beekeepers",
    },
  ]);

  const [orders, setOrders] = useState([
    {
      id: "1001",
      customerName: "Sarah Johnson",
      date: "2024-01-15",
      total: 23.48,
      status: "Preparing",
    },
    {
      id: "1002",
      customerName: "Mike Chen",
      date: "2024-01-14",
      total: 19.99,
      status: "Ready for Pickup",
    },
    {
      id: "1003",
      customerName: "Emily Davis",
      date: "2024-01-14",
      total: 31.25,
      status: "Complete",
    },
    {
      id: "1004",
      customerName: "James Wilson",
      date: "2024-01-13",
      total: 15.75,
      status: "Preparing",
    },
  ]);

  // Handler functions
  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const handleFileUpload = (file) => {
    console.log("File uploaded:", file.name);
    // Simulate verification process
    setTimeout(() => {
      setIsVerified(true);
      alert(
        "Verification document uploaded successfully! Your account is now verified."
      );
    }, 1000);
  };

  const handleStatusChange = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDeleteProduct = (productId) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts((prev) => prev.filter((product) => product.id !== productId));
    }
  };

  const handleProductSubmit = (formData) => {
    if (editingProduct) {
      // Update existing product
      setProducts((prev) =>
        prev.map((product) =>
          product.id === editingProduct.id
            ? {
                ...product,
                ...formData,
                price: Number.parseFloat(formData.price),
                inventory: Number.parseInt(formData.inventory),
              }
            : product
        )
      );
    } else {
      // Add new product
      const newProduct = {
        id: Date.now(),
        ...formData,
        price: Number.parseFloat(formData.price),
        inventory: Number.parseInt(formData.inventory),
      };
      setProducts((prev) => [...prev, newProduct]);
    }
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const renderMainContent = () => {
    if (!isVerified) {
      return (
        <VerificationPrompt status="Pending" onFileSelect={handleFileUpload} />
      );
    }

    switch (currentPage) {
      case "Dashboard":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                Dashboard Overview
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Welcome back! Here's what's happening with your store.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Total Products"
                value={products.length.toString()}
                icon={CubeIcon}
              />
              <StatCard
                title="Pending Orders"
                value={orders
                  .filter((o) => o.status === "Preparing")
                  .length.toString()}
                icon={ShoppingBagIcon}
              />
              <StatCard
                title="Ready for Pickup"
                value={orders
                  .filter((o) => o.status === "Ready for Pickup")
                  .length.toString()}
                icon={ExclamationTriangleIcon}
              />
              <StatCard
                title="Low Stock Items"
                value={products
                  .filter((p) => p.inventory < 5)
                  .length.toString()}
                icon={ExclamationTriangleIcon}
              />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
                Recent Orders
              </h2>
              <OrderTable
                orders={orders.slice(0, 3)}
                onStatusChange={handleStatusChange}
              />
            </div>
          </div>
        );

      case "Products":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                  Products
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Manage your product listings and inventory.
                </p>
              </div>
              <button
                onClick={handleAddProduct}
                className="bg-[#38e07b] hover:bg-[#2bc968] text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center space-x-2"
              >
                <PlusIcon className="h-5 w-5" />
                <span>Add Product</span>
              </button>
            </div>

            <ProductTable
              products={products}
              onEditProduct={handleEditProduct}
              onDeleteProduct={handleDeleteProduct}
            />
          </div>
        );

      case "Orders":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                Orders
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Manage and fulfill customer orders.
              </p>
            </div>

            <OrderTable orders={orders} onStatusChange={handleStatusChange} />
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                {currentPage}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                This feature is coming soon!
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#f6f8f7] dark:bg-[#122017] font-display">
      <SidebarNav
        activePage={currentPage}
        onNavigate={handleNavigate}
        isVerified={isVerified}
      />

      <main className="flex-1 p-6 overflow-auto">
        <div className="flex justify-end mb-4">
          <ThemeToggle />
        </div>
        {renderMainContent()}
      </main>

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        onSubmit={handleProductSubmit}
        initialData={editingProduct}
      />
    </div>
  );
}
