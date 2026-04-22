export function Topbar() {
  return (
    <header className="bg-surface-container-lowest/80 backdrop-blur-xl docked full-width top-0 sticky z-30 border-b border-outline-variant/50 shadow-sm flex justify-between items-center h-16 px-6 w-full max-w-container-max mx-auto">
      <div className="flex items-center gap-4 flex-1">
        <button className="md:hidden text-on-surface">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <div className="relative w-full max-w-md hidden sm:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
          <input className="w-full bg-surface-container-low text-on-surface border-none rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none font-body-md text-[14px] font-[400] leading-[1.5] placeholder:text-outline" placeholder="Search doctors, patients, or appointments..." type="text" />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-on-surface-variant hover:text-primary transition-colors duration-200 relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full"></span>
        </button>
        <div className="h-8 w-px bg-outline-variant mx-2"></div>
        <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="text-right hidden sm:block">
            <p className="font-title-md text-[18px] font-[700] leading-[1.4] text-on-surface text-sm">Dr. Sarah Jenkins</p>
            <p className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] text-secondary">Chief Administrator</p>
          </div>
          <img alt="Administrator profile" className="w-10 h-10 rounded-full object-cover border-2 border-surface-container-highest" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoN912TTGM2UalcelL-umyGL8COYLmxYidoeR_IgjStmMuN4kArmbWpQVoTMA3ehj2XAws6ZE5D5Qk2ETw5Tdz7_l-wZBrfDfwFHA84ZDFAe8joyyaFwFHBQDcijK0yhhMy6_6f__tXgkz310K33TAyMt18mC6NuwgobmP02Rs_nxNEYJlOT4r-oQd-lS9UZcDSo3S5nJIaKv9JZRDuL2qVcELPOiFMRVpOq5JvuzUcZIWK6nDG6Wu33PfvGvcOwKAr1FQa1abWKhG" />
        </div>
      </div>
    </header>
  );
}