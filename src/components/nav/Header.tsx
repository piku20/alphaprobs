import Nav from "./Nav";

const Header = () => {
  return (
    <header
      className="
        fixed inset-x-0 top-0 z-50 
        bg-white/70 
        dark:bg-white/45
        backdrop-blur-2xl
        border-b 
        border-slate-300/40 
        dark:border-white/15
        shadow-sm 
        dark:shadow-[0_4px_20px_rgba(255,255,255,0.05)]
        transition-all duration-300
      "
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Nav />
      </div>
    </header>
  );
};

export default Header;
