import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 text-white shadow-lg" style={{ background: 'var(--gradient-header)' }}>
      <div className="container mx-auto px-4">
        {/* School name and icon */}
        <div className="flex items-center justify-end gap-3 py-4 border-b border-white/10">
          <h2 className="text-lg md:text-xl font-bold">ابتدائية الخنساء برغدان</h2>
          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30">
            <i className="fas fa-question text-white text-lg"></i>
          </div>
        </div>

        {/* Main title */}
        <div className="text-center py-4 border-b border-white/10">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold">
            بوابة قواعد السلوك والمواظبة ( مبادرة انضباط )
          </h1>
        </div>

        {/* Navigation links */}
        <nav className="flex justify-center gap-6 md:gap-12 text-base md:text-lg py-3">
          <Link
            to="/"
            className="hover:text-white/80 transition-colors font-medium"
          >
            الرئيسية
          </Link>
          <span className="text-white/50">|</span>
          <Link
            to="/rules"
            className="hover:text-white/80 transition-colors font-medium"
          >
            القواعد
          </Link>
          <span className="text-white/50">|</span>
          <Link
            to="/students"
            className="hover:text-white/80 transition-colors font-medium"
          >
            لوحات الشرف
          </Link>
          <span className="text-white/50">|</span>
          <Link
            to="/about"
            className="hover:text-white/80 transition-colors font-medium"
          >
            تواصل
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
