"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [token, setToken] = useState(null);

  // Load token and projects on client
  useEffect(() => {
    const t = localStorage.getItem("token");
    setToken(t);
    if (t) loadProjects(t);
  }, []);

  async function loadProjects(token) {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/projects`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error("Error loading projects:", err);
    }
  }

  async function save() {
    if (!title) return;

    await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/projects`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title }),
    });
    setTitle("");
    loadProjects(token);
  }

  async function remove(id) {
    await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/projects/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    loadProjects(token);
  }

  return (
    <div className="flex min-h-screen bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Sidebar />

      <div className="flex-1 p-8 space-y-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Projects</h1>

        {/* Add Project Form */}
        <Card className="bg-white p-6 shadow-lg rounded-2xl flex flex-col sm:flex-row gap-4">
          <Input
            placeholder="Project title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Button className="bg-purple-600 hover:bg-purple-700 text-white m-4" onClick={save}>
            Add Project
          </Button>
        </Card>

        {/* Projects List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <Card
              key={p.id}
              className="flex justify-between items-center p-4 bg-white shadow-md rounded-2xl hover:shadow-xl transition"
            >
              <span className="text-gray-700 font-medium">{p.title}</span>
              <Button
                className="bg-red-500 hover:bg-red-600 text-white"
                onClick={() => remove(p.id)}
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
