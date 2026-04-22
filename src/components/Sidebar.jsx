export function Sidebar() {
  return (
    <nav className="fixed left-0 top-0 h-full w-64 z-40 border-r border-outline-variant bg-surface-bright flex-col py-6 px-4 gap-2 hidden md:flex">
      <div className="mb-8 px-2">
        <h1 className="font-headline-lg text-[32px] font-[800] leading-[1.2] text-primary">Aadityaa</h1>
        <p className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] text-secondary uppercase mt-1">Health System</p>
      </div>
      <div className="flex-1 space-y-1">
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-secondary-container text-on-secondary-container border-r-4 border-primary transition-all duration-300" href="#">
          <span className="material-symbols-outlined icon-fill">dashboard</span>
          <span className="font-title-md text-[18px] font-[700] leading-[1.4]">Overview</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-secondary hover:bg-surface-container hover:text-on-surface transition-all duration-300 hover:translate-x-1" href="#">
          <span className="material-symbols-outlined">medical_services</span>
          <span className="font-title-md text-[18px] font-[700] leading-[1.4]">Doctors</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-secondary hover:bg-surface-container hover:text-on-surface transition-all duration-300 hover:translate-x-1" href="#">
          <span className="material-symbols-outlined">group</span>
          <span className="font-title-md text-[18px] font-[700] leading-[1.4]">Patients</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-secondary hover:bg-surface-container hover:text-on-surface transition-all duration-300 hover:translate-x-1" href="#">
          <span className="material-symbols-outlined">calendar_month</span>
          <span className="font-title-md text-[18px] font-[700] leading-[1.4]">Appointments</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-secondary hover:bg-surface-container hover:text-on-surface transition-all duration-300 hover:translate-x-1" href="#">
          <span className="material-symbols-outlined">vaccines</span>
          <span className="font-title-md text-[18px] font-[700] leading-[1.4]">Surgeries</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-secondary hover:bg-surface-container hover:text-on-surface transition-all duration-300 hover:translate-x-1" href="#">
          <span className="material-symbols-outlined">chat</span>
          <span className="font-title-md text-[18px] font-[700] leading-[1.4]">Messages</span>
          <span className="ml-auto bg-error text-on-error font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] px-2 py-0.5 rounded-full">5</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-secondary hover:bg-surface-container hover:text-on-surface transition-all duration-300 hover:translate-x-1" href="#">
          <span className="material-symbols-outlined">bar_chart</span>
          <span className="font-title-md text-[18px] font-[700] leading-[1.4]">Reports</span>
        </a>
      </div>
      <div className="mt-auto space-y-1 pt-4 border-t border-outline-variant">
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-secondary hover:bg-surface-container hover:text-on-surface transition-all duration-300 hover:translate-x-1" href="#">
          <span className="material-symbols-outlined">settings</span>
          <span className="font-title-md text-[18px] font-[700] leading-[1.4]">Settings</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-secondary hover:bg-error-container hover:text-on-error-container transition-all duration-300 hover:translate-x-1" href="#">
          <span className="material-symbols-outlined">logout</span>
          <span className="font-title-md text-[18px] font-[700] leading-[1.4]">Logout</span>
        </a>
      </div>
    </nav>
  );
}