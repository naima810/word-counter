export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center bg-slate-800 text-white p-4 shadow-md">
      {/* Logo / Title */}
      <h1 className="text-xl font-bold">Word Counter</h1>

      {/* Links */}
      <ul className="hidden md:flex list-none gap-6">
        <li>
          <a href="#blogs" className="hover:text-blue-400 transition-colors">Blogs</a>
        </li>
        <li>
          <a href="#about" className="hover:text-blue-400 transition-colors">About Us</a>
        </li>
        <li>
          <a href="#contact" className="hover:text-blue-400 transition-colors">Community</a>
        </li>
      </ul>

      {/* Mobile menu placeholder */}
      <div className="md:hidden">
        <button className="text-white">☰</button>
      </div>
    </nav>
  );
}
