"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");

  async function upload() {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/upload/image`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });

      const data = await res.json();
      setUrl(data.url);
    } catch (err) {
      console.error("Upload failed:", err);
    }
  }

  return (
    <div className="flex min-h-screen bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <Card className="w-full max-w-md p-8 shadow-lg rounded-2xl bg-white">
          <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
            Upload Image
          </h1>

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="mb-4 w-full text-gray-700"
          />

          <Button
            onClick={upload}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white mb-4"
          >
            Upload
          </Button>

          {url && (
            <div className="mt-4 text-center">
              <p className="mb-2 text-gray-700">Uploaded URL:</p>
              <a
                href={url}
                target="_blank"
                className="text-purple-600 underline break-all"
              >
                {url}
              </a>
              {file && file.type.startsWith("image/") && (
                <img
                  src={url}
                  alt="Uploaded"
                  className="mt-4 rounded-lg max-h-60 mx-auto"
                />
              )}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
