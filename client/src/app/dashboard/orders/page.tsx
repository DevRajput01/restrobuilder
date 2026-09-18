"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "@/lib/axios";
import { 
  ShoppingBag, Clock, Check, X, Phone, MapPin, 
  ArrowLeft, ChefHat, Bike, CheckCircle2, User, 
  Search, Calendar, DollarSign, AlertCircle, FileText
} from "lucide-react";

interface OrderItem {
  id?: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  customerNotes?: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: string;
  status: "PENDING" | "CONFIRMED" | "PREPARING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
  createdAt: string;
  restaurant?: {
    id: string;
    name: string;
    slug: string;
  };
}

const statusConfig: Record<string, { label: string; bg: string; text: string; border: string; icon: any }> = {
  PENDING: {
    label: "Pending",
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    icon: Clock,
  },
  CONFIRMED: {
    label: "Confirmed",
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    icon: Check,
  },
  PREPARING: {
    label: "Preparing",
    bg: "bg-purple-50",
    text: "text-purple-700",
    border: "border-purple-200",
    icon: ChefHat,
  },
  OUT_FOR_DELIVERY: {
    label: "Out for Delivery",
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    border: "border-indigo-200",
    icon: Bike,
  },
  DELIVERED: {
    label: "Delivered",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    icon: CheckCircle2,
  },
  CANCELLED: {
    label: "Cancelled",
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
    icon: X,
  },
};

export default function OwnerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const router = useRouter();

  const fetchOrders = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const res = await axios.get("/api/my-orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data.orders || []);
    } catch {
      router.push("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [router]);

  const updateStatus = async (orderId: string, status: string) => {
    const token = localStorage.getItem("token");
    setUpdatingId(orderId);
    try {
      await axios.patch(
        `/api/my-orders/${orderId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: status as any } : o))
      );
    } catch {
      alert("Failed to update order status");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesFilter = filter === "ALL" || o.status === filter;
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesFilter;

    const matchesSearch =
      o.customerName.toLowerCase().includes(query) ||
      o.customerPhone.toLowerCase().includes(query) ||
      o.deliveryAddress.toLowerCase().includes(query) ||
      o.id.toLowerCase().includes(query) ||
      (o.items && o.items.some((i) => i.name.toLowerCase().includes(query)));

    return matchesFilter && matchesSearch;
  });

  const formatPrice = (val: any) => {
    const num = Number(val);
    return isNaN(num) ? "0.00" : num.toFixed(2);
  };

  const pendingCount = orders.filter((o) => o.status === "PENDING").length;
  const activeCount = orders.filter((o) =>
    ["CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY"].includes(o.status)
  ).length;
  const deliveredCount = orders.filter((o) => o.status === "DELIVERED").length;
  const totalRevenue = orders
    .filter((o) => o.status !== "CANCELLED")
    .reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-orange-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-500 font-medium text-sm">Loading online orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="p-6 md:p-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/dashboard")}
              className="p-2.5 bg-white rounded-2xl shadow-sm border border-slate-200 hover:bg-slate-100 transition"
              title="Back to Dashboard"
            >
              <ArrowLeft size={20} className="text-slate-700" />
            </button>
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-sm">
              <ShoppingBag size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Online Orders
                </h1>
                {pendingCount > 0 && (
                  <span className="bg-amber-500 text-white text-xs font-black px-2.5 py-0.5 rounded-full animate-pulse">
                    {pendingCount} new
                  </span>
                )}
              </div>
              <p className="text-slate-500 text-sm">
                Track and manage customer food delivery orders
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search customer, phone, item..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 shadow-sm"
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                Pending Orders
              </span>
              <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                <Clock size={16} />
              </div>
            </div>
            <p className="text-3xl font-black text-slate-900">{pendingCount}</p>
            <p className="text-xs text-slate-400 mt-1">Needs attention</p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                In Progress
              </span>
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                <ChefHat size={16} />
              </div>
            </div>
            <p className="text-3xl font-black text-slate-900">{activeCount}</p>
            <p className="text-xs text-slate-400 mt-1">Kitchen & Out for delivery</p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                Delivered
              </span>
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                <CheckCircle2 size={16} />
              </div>
            </div>
            <p className="text-3xl font-black text-slate-900">{deliveredCount}</p>
            <p className="text-xs text-slate-400 mt-1">Successfully fulfilled</p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Total Revenue
              </span>
              <div className="p-2 bg-slate-100 text-slate-700 rounded-xl">
                <DollarSign size={16} />
              </div>
            </div>
            <p className="text-3xl font-black text-slate-900">
              ${formatPrice(totalRevenue)}
            </p>
            <p className="text-xs text-slate-400 mt-1">Pay on Delivery orders</p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {[
            { key: "ALL", label: "All Orders", count: orders.length },
            { key: "PENDING", label: "Pending", count: pendingCount },
            {
              key: "CONFIRMED",
              label: "Confirmed",
              count: orders.filter((o) => o.status === "CONFIRMED").length,
            },
            {
              key: "PREPARING",
              label: "Preparing",
              count: orders.filter((o) => o.status === "PREPARING").length,
            },
            {
              key: "OUT_FOR_DELIVERY",
              label: "Out for Delivery",
              count: orders.filter((o) => o.status === "OUT_FOR_DELIVERY").length,
            },
            { key: "DELIVERED", label: "Delivered", count: deliveredCount },
            {
              key: "CANCELLED",
              label: "Cancelled",
              count: orders.filter((o) => o.status === "CANCELLED").length,
            },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                filter === tab.key
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  filter === tab.key
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Order Cards Grid */}
        {filteredOrders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <ShoppingBag className="mx-auto text-slate-300 mb-4" size={48} />
            <h3 className="text-lg font-bold text-slate-800">No orders found</h3>
            <p className="text-slate-400 text-sm mt-1 max-w-sm mx-auto">
              {searchQuery
                ? `No orders matching "${searchQuery}". Try clearing your search.`
                : "When customers order from your restaurant website, they will appear here in real-time."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredOrders.map((order) => {
              const statusInfo = statusConfig[order.status] || statusConfig.PENDING;
              const StatusIcon = statusInfo.icon;
              const isUpdating = updatingId === order.id;

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden"
                >
                  {/* Card Header */}
                  <div className="p-6 pb-4 border-b border-slate-100">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-slate-400 uppercase">
                            #{order.id.slice(0, 8)}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-xs font-semibold text-orange-600">
                            {order.restaurant?.name || "Restaurant"}
                          </span>
                        </div>
                        <h2 className="text-lg font-extrabold text-slate-900 mt-1 flex items-center gap-2">
                          <User size={18} className="text-slate-400" />
                          {order.customerName}
                        </h2>
                      </div>

                      {/* Status Badge */}
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${statusInfo.bg} ${statusInfo.text} ${statusInfo.border}`}
                      >
                        <StatusIcon size={13} />
                        {statusInfo.label}
                      </span>
                    </div>

                    {/* Meta line: Time + Payment */}
                    <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-500 mt-2">
                      <div className="flex items-center gap-1">
                        <Calendar size={13} className="text-slate-400" />
                        <span>
                          {new Date(order.createdAt).toLocaleString(undefined, {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <span className="text-slate-300">•</span>
                      <div className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 font-bold px-2 py-0.5 rounded-md border border-amber-200 text-[11px]">
                        💵 Pay on Delivery
                      </div>
                    </div>
                  </div>

                  {/* Customer Contact & Address */}
                  <div className="p-6 py-4 bg-slate-50/50 space-y-2 text-sm border-b border-slate-100">
                    <div className="flex items-center gap-2 text-slate-700 font-medium">
                      <Phone size={15} className="text-slate-400 shrink-0" />
                      <a
                        href={`tel:${order.customerPhone}`}
                        className="text-orange-600 hover:underline font-semibold"
                      >
                        {order.customerPhone}
                      </a>
                    </div>
                    <div className="flex items-start gap-2 text-slate-700">
                      <MapPin size={15} className="text-slate-400 shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-600 leading-relaxed font-medium">
                        {order.deliveryAddress}
                      </span>
                    </div>
                    {order.customerNotes && (
                      <div className="flex items-start gap-2 text-xs text-amber-900 bg-amber-50/80 border border-amber-200 rounded-xl p-2.5 mt-1">
                        <FileText size={14} className="text-amber-600 shrink-0 mt-0.5" />
                        <span className="italic">
                          <strong>Note:</strong> {order.customerNotes}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Itemized Order Menu */}
                  <div className="p-6 py-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                      Ordered Items (
                      {Array.isArray(order.items)
                        ? order.items.reduce((acc, i) => acc + (i.quantity || 1), 0)
                        : 0}
                      )
                    </p>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {Array.isArray(order.items) &&
                        order.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between text-sm py-1 border-b border-slate-50 last:border-0"
                          >
                            <div className="flex items-center gap-2">
                              <span className="w-6 h-6 rounded-lg bg-orange-100 text-orange-700 text-xs font-black flex items-center justify-center">
                                {item.quantity}×
                              </span>
                              <span className="font-semibold text-slate-800">
                                {item.name}
                              </span>
                            </div>
                            <span className="font-bold text-slate-700">
                              ${formatPrice((Number(item.price) || 0) * (item.quantity || 1))}
                            </span>
                          </div>
                        ))}
                    </div>

                    {/* Total */}
                    <div className="flex items-center justify-between pt-3 mt-2 border-t border-slate-100">
                      <span className="text-xs font-bold uppercase text-slate-500">
                        Total Amount Due:
                      </span>
                      <span className="text-xl font-black text-slate-900">
                        ${formatPrice(order.totalAmount)}
                      </span>
                    </div>
                  </div>

                  {/* Status Action Workflow Buttons */}
                  <div className="p-6 pt-3 bg-white border-t border-slate-100 flex flex-wrap gap-2 items-center">
                    {order.status === "PENDING" && (
                      <>
                        <button
                          disabled={isUpdating}
                          onClick={() => updateStatus(order.id, "CONFIRMED")}
                          className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm shadow-blue-200"
                        >
                          <Check size={14} /> Accept & Confirm
                        </button>
                        <button
                          disabled={isUpdating}
                          onClick={() => updateStatus(order.id, "CANCELLED")}
                          className="px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
                        >
                          <X size={14} /> Reject
                        </button>
                      </>
                    )}

                    {order.status === "CONFIRMED" && (
                      <>
                        <button
                          disabled={isUpdating}
                          onClick={() => updateStatus(order.id, "PREPARING")}
                          className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm shadow-purple-200"
                        >
                          <ChefHat size={14} /> Start Preparing
                        </button>
                        <button
                          disabled={isUpdating}
                          onClick={() => updateStatus(order.id, "CANCELLED")}
                          className="px-3 py-2.5 text-slate-400 hover:text-red-500 text-xs font-bold rounded-xl transition"
                        >
                          Cancel
                        </button>
                      </>
                    )}

                    {order.status === "PREPARING" && (
                      <button
                        disabled={isUpdating}
                        onClick={() => updateStatus(order.id, "OUT_FOR_DELIVERY")}
                        className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm shadow-indigo-200"
                      >
                        <Bike size={14} /> Send Out For Delivery
                      </button>
                    )}

                    {order.status === "OUT_FOR_DELIVERY" && (
                      <button
                        disabled={isUpdating}
                        onClick={() => updateStatus(order.id, "DELIVERED")}
                        className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm shadow-emerald-200"
                      >
                        <CheckCircle2 size={14} /> Mark as Delivered (Paid)
                      </button>
                    )}

                    {(order.status === "DELIVERED" || order.status === "CANCELLED") && (
                      <div className="w-full flex items-center justify-between text-xs font-medium text-slate-400">
                        <span>Order closed</span>
                        <button
                          onClick={() => updateStatus(order.id, "PENDING")}
                          className="text-slate-400 hover:text-slate-700 underline text-[11px]"
                        >
                          Reopen as Pending
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
