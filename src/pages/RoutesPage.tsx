
import React, { useEffect, useState } from "react";
import { getRoutes, createRoute, updateRoute, deleteRoute } from "../services/api";

type RouteType = {
  id: string;
  name: string;
  origin: string;
  destination: string;
};

export default function RoutesPage() {
  const [routes, setRoutes] = useState<RouteType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<Partial<RouteType>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchRoutes = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getRoutes();
      setRoutes(Array.isArray(data) ? data : []);
    } catch (e: any) {
      setError(e.message || "Failed to load routes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.origin || !form.destination) {
      setError("All fields are required");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      if (editingId) {
        await updateRoute(editingId, form);
      } else {
        await createRoute(form);
      }
      setForm({});
      setEditingId(null);
      fetchRoutes();
    } catch (e: any) {
      setError(e.message || "Failed to save route");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (route: RouteType) => {
    setForm(route);
    setEditingId(route.id);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this route?")) return;
    setSubmitting(true);
    setError("");
    try {
      await deleteRoute(id);
      fetchRoutes();
    } catch (e: any) {
      setError(e.message || "Failed to delete route");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Routes Management</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Route Name"
          value={form.name || ""}
          onChange={handleChange}
          required
        />
        <input
          name="origin"
          placeholder="Origin"
          value={form.origin || ""}
          onChange={handleChange}
          required
        />
        <input
          name="destination"
          placeholder="Destination"
          value={form.destination || ""}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={submitting}>
          {editingId ? "Update" : "Add"} Route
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
              <th>Name</th>
              <th>Origin</th>
              <th>Destination</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {routes.map(route => (
              <tr key={route.id}>
                <td>{route.name}</td>
                <td>{route.origin}</td>
                <td>{route.destination}</td>
                <td>
                  <button onClick={() => handleEdit(route)} disabled={submitting}>Edit</button>
                  <button onClick={() => handleDelete(route.id)} disabled={submitting}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}