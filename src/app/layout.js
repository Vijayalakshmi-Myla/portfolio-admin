import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import "@/app/globals.css";

export default function Layout({ children }) {
  return (
    <html>
      <body className="bg-gray-100 flex">
        {/* <Sidebar /> */}
        <div className="flex-1">
          {/* <Header /> */}
          <main className="p-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
