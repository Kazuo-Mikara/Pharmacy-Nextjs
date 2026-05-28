import Header from "./components/header";
import Footer from "./components/footer";
import { Toaster } from "react-hot-toast";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow w-full pt-20">{children}</main>
      <Footer />
      <Toaster position="top-center" reverseOrder={false} />
    </div>
  );
}
