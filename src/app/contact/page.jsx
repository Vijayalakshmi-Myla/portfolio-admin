"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getContact, updateContact } from "@/lib/api";

export default function Contact() {
  const [form, setForm] = useState({});

  useEffect(() => {
    getContact().then(setForm);
  }, []);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function save() {
    await updateContact(form);
    alert("Contact details updated!");
  }

  return (
    <div className="flex min-h-screen bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Contact Details</h1>

        <Card className="bg-white p-6 shadow-lg rounded-2xl max-w-xl mx-auto space-y-4">
          {["email", "phone", "address", "whatsapp", "linkedin", "github"].map((f) => (
            <input
              key={f}
              name={f}
              value={form[f] || ""}
              onChange={change}
              placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
              className="border rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 m-3"
            />
          ))}

          <Button
            className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            onClick={save}
          >
            Save
          </Button>
        </Card>
      </div>
    </div>
  );
}
