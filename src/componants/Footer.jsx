const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-400 py-6 text-center border-t border-gray-700">
      <p className="text-sm">© 2026 Todo-List-App. Built with ❤️ for Faisal.</p>
      <div className="flex justify-center gap-4 mt-2">
        <span className="hover:text-white cursor-pointer transition">Privacy Policy</span>
        <span>•</span>
        <span className="hover:text-white cursor-pointer transition">Terms of Service</span>
      </div>
    </footer>
  );
};

export default Footer;