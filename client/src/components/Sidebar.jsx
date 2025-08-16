// Sidebar.js
const Sidebar = () => {
  const menuItems = [
    "Vitals",
    "Symptom Checker",
    "Blood Reports",
    "Consultation",
    "Doctors Section",
    "Profile Section",
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white shadow-lg h-full p-4 flex flex-col">
      <h2 className="text-xl font-bold mb-6 border-b border-gray-700 pb-2">
        Menu
      </h2>
      <ul className="space-y-2 flex-1">
        {menuItems.map((item, index) => (
          <li
            key={index}
            className="p-3 rounded-lg text-lg font-medium hover:bg-gray-700 transition-colors duration-200 cursor-pointer"
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
