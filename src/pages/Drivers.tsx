
import React, { useEffect, useState } from "react";
import { getDrivers, createDriver, updateDriver, deleteDriver } from "../services/api";

type Driver = {
  id: string;
  name: string;
  license: string;
  phone: string;
};

export default function Drivers() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<Partial<Driver>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchDrivers = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getDrivers();
  setDrivers(Array.isArray(data) ? data : []);
    } catch (e: any) {
      setError(e.message || "Failed to load drivers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.license || !form.phone) {
      setError("All fields are required");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      if (editingId) {
        await updateDriver(editingId, form);
      } else {
        await createDriver(form);
      }
      setForm({});
      setEditingId(null);
      fetchDrivers();
    } catch (e: any) {
      setError(e.message || "Failed to save driver");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (driver: Driver) => {
    setForm(driver);
    setEditingId(driver.id);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this driver?")) return;
    setSubmitting(true);
    setError("");
    try {
      await deleteDriver(id);
      fetchDrivers();
    } catch (e: any) {
      setError(e.message || "Failed to delete driver");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Drivers Management</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name || ""}
          onChange={handleChange}
          required
        />
        <input
          name="license"
          placeholder="License"
          value={form.license || ""}
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone || ""}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={submitting}>
          {editingId ? "Update" : "Add"} Driver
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
              <th>License</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map(driver => (
              <tr key={driver.id}>
                <td>{driver.name}</td>
                <td>{driver.license}</td>
                <td>{driver.phone}</td>
                <td>
                  <button onClick={() => handleEdit(driver)} disabled={submitting}>Edit</button>
                  <button onClick={() => handleDelete(driver.id)} disabled={submitting}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}