import { useMemo, useState } from "react";
import OrderHistoryCard from "../components/user/OrderHistoryCard";
import { ordersData } from "../utils/constants";

const Orders = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const visibleOrders = useMemo(
    () =>
      ordersData.filter((order) =>
        [order.title, order.cinema, order.id].some((value) =>
          value.toLowerCase().includes(normalizedSearch),
        ),
      ),
    [normalizedSearch],
  );

  const totalSpent = ordersData.reduce((total, order) => total + order.total, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-screen-xl px-4">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Order history</h1>
            <p className="mt-2 text-gray-500">Review your previous movie bookings and receipts.</p>
          </div>
          <label className="w-full sm:max-w-xs">
            <span className="sr-only">Search order history</span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search bookings"
              className="w-full rounded-md border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-pink-400 focus:ring-4 focus:ring-pink-100"
            />
          </label>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total bookings</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{ordersData.length}</p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Tickets booked</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">
              {ordersData.reduce((total, order) => total + order.quantity, 0)}
            </p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total spent</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">NPR {totalSpent.toFixed(2)}</p>
          </div>
        </div>

        <div className="space-y-5">
          {visibleOrders.length > 0 ? (
            visibleOrders.map((order) => <OrderHistoryCard key={order.id} order={order} />)
          ) : (
            <div className="rounded-xl bg-white px-6 py-16 text-center shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900">No bookings found</h2>
              <p className="mt-2 text-sm text-gray-500">Try searching by movie, cinema, or booking ID.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
