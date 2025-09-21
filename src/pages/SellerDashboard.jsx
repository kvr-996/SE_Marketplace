import React, { useState } from "react";
import SellerNavbar from "../components/SellerNavbar";

const SellerDashboard = () => {
    return (
    <>
      <SellerNavbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Dashboard Overview
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage store, products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Orders", value: 128 },
            { label: "Pending Orders", value: 6 },
            { label: "Products Listed", value: 24 },
            { label: "Revenue", value: 12450 },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-gray-800 shadow rounded-lg p-6"
            >
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {stat.label}
              </p>
              <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-gray-600 shadow rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
          <table className="w-full text-sm">
            <thead className="text-gray-600 dark:text-gray-300 border-b">
              <tr>
                <th className="text-left py-2">Order ID</th>
                <th className="text-left py-2">Product</th>
                <th className="text-left py-2">Status</th>
                <th className="text-left py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  id: "ORD123",
                  product: "Organic Apples",
                  status: "Preparing",
                  date: "2025-09-21",
                },
                {
                  id: "ORD124",
                  product: "Handmade Bag",
                  status: "Shipped",
                  date: "2025-09-20",
                },
                {
                  id: "ORD125",
                  product: "Fresh Milk",
                  status: "Ready for Pickup",
                  date: "2025-09-18`",
                },
              ].map((order) => (
                <tr key={order.id} className="border-b last:border-0">
                  <td className="py-2">{order.id}</td>
                  <td>{order.product}</td>
                  <td>
                    <span className="px-2 py-1 text-xs rounded-full bg-primary/20 text-primary">
                      {order.status}
                    </span>
                  </td>
                  <td>{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Notifications</h2>
          <ul className="space-y-3 text-sm">
            <li className="p-3 bg-primary/10 text-gray-800 dark:text-white rounded">
              Your Aadhaar verification is pending.
            </li>
            <li className="p-3 bg-yellow-100 text-yellow-800 rounded">
              1 product is low in stock.
            </li>
            <li className="p-3 bg-blue-100 text-blue-800 rounded">
              New message from Buyer X.
            </li>
          </ul>
        </div>

        <div className="flex gap-4">
          <a
            href="#"
            className="px-4 py-2 bg-primary text-background-dark font-bold rounded-lg hover:bg-opacity-80"
          >
            + Add Product
          </a>
          <a
            href="#"
            className="px-4 py-2 bg-background-light dark:bg-background-dark border border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-background-dark"
          >
            View Storefront
          </a>
        </div>
      </main>
    </>
  );
};

export default SellerDashboard;
