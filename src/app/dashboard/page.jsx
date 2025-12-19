import Protected from "@/components/Protected";
import Sidebar from "@/components/Sidebar";

export default function Dashboard() {
  return (
    <Protected>
      <div className="flex min-h-screen bg-linear-to-br from-indigo-100 via-purple-50 to-pink-100">
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <div className="flex-1 p-8">
          <h1 className="text-4xl font-bold mb-8 text-gray-800">
            Dashboard
          </h1>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Skills Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition cursor-pointer">
              <h3 className="text-xl font-semibold mb-2 text-gray-700">Skills</h3>
              <p className="text-gray-500">Manage your skills</p>
            </div>

            {/* Projects Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition cursor-pointer">
              <h3 className="text-xl font-semibold mb-2 text-gray-700">Projects</h3>
              <p className="text-gray-500">Manage your projects</p>
            </div>

            {/* Contact Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition cursor-pointer">
              <h3 className="text-xl font-semibold mb-2 text-gray-700">Contact</h3>
              <p className="text-gray-500">Update contact details</p>
            </div>
          </div>
        </div>
      </div>
    </Protected>
  );
}
