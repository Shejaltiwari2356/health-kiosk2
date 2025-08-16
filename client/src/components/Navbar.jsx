// Navbar.js
const Navbar = ({ websiteName, uniqueId }) => {
  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 bg-gray-800 text-white shadow-md">
      <div className="text-2xl font-bold">{websiteName}</div>
      <div className="text-lg font-medium">
        {uniqueId ? `Welcome, ${uniqueId}` : "Guest"}
      </div>
    </nav>
  );
};

export default Navbar;
