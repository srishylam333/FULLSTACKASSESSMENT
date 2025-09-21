
import React, { useEffect, useState } from "react";
import { getOrders, createOrder, updateOrder, deleteOrder } from "../services/api";

type Order = {
  id: string;
  customer: string;
  value: number;
  status: string;
};

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<Partial<Order>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (e: any) {
      setError(e.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customer || !form.value || !form.status) {
      setError("All fields are required");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      if (editingId) {
        await updateOrder(editingId, { ...form, value: Number(form.value) });
      } else {
        await createOrder({ ...form, value: Number(form.value) });
      }
      setForm({});
      setEditingId(null);
      fetchOrders();
    } catch (e: any) {
      setError(e.message || "Failed to save order");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (order: Order) => {
    setForm(order);
    setEditingId(order.id);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this order?")) return;
    setSubmitting(true);
    setError("");
    try {
      await deleteOrder(id);
      fetchOrders();
    } catch (e: any) {
      setError(e.message || "Failed to delete order");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Orders Management</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="customer"
          placeholder="Customer"
          value={form.customer || ""}
          onChange={handleChange}
          required
        />
        <input
          name="value"
          type="number"
          placeholder="Order Value"
          value={form.value || ""}
          onChange={handleChange}
          required
        />
        <select
          name="status"
          value={form.status || ""}
          onChange={handleChange}
          required
        >
          <option value="">Select Status</option>
          <option value="pending">Pending</option>
          <option value="delivered">Delivered</option>
          <option value="late">Late</option>
        </select>
        <button type="submit" disabled={submitting}>
          {editingId ? "Update" : "Add"} Order
        </button>
        {editingId && (
          <button type="button" onClick={() => { setForm({}); setEditingId(null); }}>
            Cancel
          </button>
        )}
      </form>
      {error && <div style={{ color: "red" }}>{error}</div>}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <table style={{ width: "100%", marginTop: 16, background: "#fff", borderRadius: 8 }}>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Value</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td>{order.customer}</td>
                <td>{order.value}</td>
                <td>{order.status}</td>
                <td>
                  <button onClick={() => handleEdit(order)} disabled={submitting}>Edit</button>
                  <button onClick={() => handleDelete(order.id)} disabled={submitting}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}