"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { getSkills } from "@/lib/api";

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState({ name: "", level: "" });
  const [token, setToken] = useState(null);

  // Load token and skills on client-side
  useEffect(() => {
    const t = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    setToken(t);
    if (t) loadSkills(t);
  }, []);

  async function loadSkills(token) {
    try {
      const data = await getSkills(token);
      setSkills(data || []);
    } catch (err) {
      console.error("Error loading skills:", err);
    }
  }

  async function save() {
    if (!form.name || !form.level) return alert("Please fill in both fields!");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/skills`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to add skill");

      setForm({ name: "", level: "" });
      loadSkills(token);
    } catch (err) {
      console.error(err);
      alert("Error adding skill");
    }
  }

  async function remove(id) {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/skills/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete skill");
      loadSkills(token);
    } catch (err) {
      console.error(err);
      alert("Error deleting skill");
    }
  }

  return (
    <div className="flex min-h-screen bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Sidebar />

      <div className="flex-1 p-8 space-y-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
          Skills
        </h1>

        {/* Add Skill Form */}
        <Card className="bg-white p-6 shadow-lg rounded-2xl">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              placeholder="Skill name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <Input
              placeholder="Level %"
              type="number"
              min={0}
              max={100}
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value })}
            />
            <Button
              className="bg-purple-600 hover:bg-purple-700 text-white"
              onClick={save}
            >
              Add Skill
            </Button>
          </div>
        </Card>

        {/* Skills List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.length === 0 && (
            <p className="text-gray-500 col-span-full text-center">
              No skills added yet.
            </p>
          )}

          {skills.map((s) => (
            <Card
              key={s.id}
              className="flex justify-between items-center p-4 bg-white shadow-md rounded-2xl hover:shadow-xl transition"
            >
              <div>
                <b className="text-gray-700">{s.name}</b> – {s.level}%
              </div>
              <Button
                className="bg-red-500 hover:bg-red-600 text-white"
                onClick={() => remove(s.id)}
              >
                Delete
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
