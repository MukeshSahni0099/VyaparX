import { useEffect, useState } from "react";
import api from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";
import { formatCurrency } from "../utils/helpers";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState(null);

  const fetchOrders = async () => {
    const endpoint = user.role === "shop_owner" ? "/orders/owner" : "/orders/my";
    const { data } = await api.get(endpoint);
    setOrders(data.orders);
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (orderId, status) => {
    try {
      await api.patch(`/orders/${orderId}/status`, { status });
      toast.success("Order updated");
      fetchOrders();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update order");
    }
  };

  if (!orders) return <LoadingSpinner text="Loading orders..." />;

  return (
    <div className="container-app py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{user.role === "shop_owner" ? "Incoming Orders" : "My Orders"}</h1>
        <p className="text-slate-600">
          {user.role === "shop_owner" ? "Track customer orders for your fruits." : "Review your order history."}
        </p>
      </div>

      <div className="space-y-5">
        {orders.map((order) => (
          <div key={order._id} className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500">Order ID</p>
                <p className="font-semibold">{order._id}</p>
              </div>
              <div className="badge">{order.status}</div>
            </div>

            <div className="mt-4 space-y-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold">{formatCurrency(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <p className="font-bold">Total: {formatCurrency(order.totalAmount)}</p>
              {user.role === "shop_owner" && (
                <select className="input max-w-52" value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)}>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              )}
            </div>
          </div>
        ))}
      </div>

      {orders.length === 0 && <div className="card p-8 text-center text-slate-500">No orders found.</div>}
    </div>
  );
}
