const Glow = () => (
  <div className="absolute inset-0 -z-10 pointer-events-none">
    <div className="absolute -top-40 -left-20 w-96 h-96 bg-indigo-500/20 dark:bg-indigo-700/10 rounded-full blur-3xl animate-drift" />
    <div className="absolute bottom-0 -right-20 w-96 h-96 bg-violet-500/20 dark:bg-violet-700/10 rounded-full blur-3xl" />
  </div>
);


export default Glow;