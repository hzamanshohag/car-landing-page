import Navbar from "@/components/Navbar";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div>
      <Navbar />
      <main>
        <div className="min-h-screen">{children}</div>
      </main>
    </div>
  );
};

export default Layout;
