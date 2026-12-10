const OrderHistoryCard = ({ order }) => {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-100">
      <div className="flex flex-col gap-5 p-5 sm:flex-row">
        <img
          src={order.poster}
          alt={order.title}
          className="h-40 w-28 rounded-lg object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-col justify-between gap-2 sm:flex-row">
            <div>
              <span className="text-xs font-medium uppercase tracking-wide text-green-600">
                Completed
              </span>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">{order.title}</h2>
              <p className="mt-1 text-sm text-gray-500">{order.datetime}</p>
            </div>
            <p className="text-lg font-bold text-gray-900">NPR {order.total.toFixed(2)}</p>
          </div>

          <div className="mt-4 grid gap-3 text-sm text-gray-600 sm:grid-cols-2">
            <div>
              <span className="text-gray-400">Cinema</span>
              <p className="mt-0.5 font-medium text-gray-800">{order.cinema}</p>
            </div>
            <div>
              <span className="text-gray-400">Seats</span>
              <p className="mt-0.5 font-medium text-gray-800">{order.seats}</p>
            </div>
            <div>
              <span className="text-gray-400">Tickets</span>
              <p className="mt-0.5 font-medium text-gray-800">
                {order.quantity} × {order.format}
              </p>
            </div>
            <div>
              <span className="text-gray-400">Booking ID</span>
              <p className="mt-0.5 font-medium text-gray-800">{order.id}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3 border-t border-gray-100 pt-4 text-xs text-gray-500">
            <span>Paid with {order.paymentMethod}</span>
            <span>Booked {order.bookingTime}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 border-t border-gray-100 bg-gray-50 px-5 py-3">
        <button type="button" className="text-sm font-medium text-pink-600 hover:text-pink-700">
          Download receipt
        </button>
        <button type="button" className="text-sm font-medium text-gray-600 hover:text-gray-900">
          View details
        </button>
      </div>
    </article>
  );
};

export default OrderHistoryCard;
