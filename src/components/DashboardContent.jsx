export function DashboardContent() {
  return (
    <main className="flex-1 p-6 md:p-8 max-w-[1280px] mx-auto w-full space-y-8">
      {/* Header & Quick Actions */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4">
        <div>
          <h2 className="font-headline-lg text-[32px] font-[800] leading-[1.2] text-on-surface">Operations Overview</h2>
          <p className="font-body-lg text-[18px] font-[400] leading-[1.6] text-secondary mt-1">Today's hospital metrics and critical tasks.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="bg-primary text-on-primary px-4 py-2 rounded-lg font-title-md text-[18px] font-[700] leading-[1.4] flex items-center gap-2 shadow-sm hover:-translate-y-0.5 transition-transform">
            <span className="material-symbols-outlined text-[20px]">add</span>
            New Doctor
          </button>
          <button className="bg-surface-container-lowest text-primary border border-outline-variant px-4 py-2 rounded-lg font-title-md text-[18px] font-[700] leading-[1.4] flex items-center gap-2 hover:bg-surface-container-low transition-colors">
            <span className="material-symbols-outlined text-[20px]">calendar_add_on</span>
            Appointment
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant/50 p-4 rounded-xl flex flex-col justify-between hover:-translate-y-1 transition-transform shadow-sm">
          <div className="flex justify-between items-start text-secondary mb-4">
            <span className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] uppercase">Total Doctors</span>
            <span className="material-symbols-outlined text-primary">medical_services</span>
          </div>
          <div>
            <p className="font-headline-lg text-[32px] font-[800] leading-[1.2] text-on-surface">124</p>
            <p className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] text-primary mt-1 flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">arrow_upward</span> 2% this month</p>
          </div>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant/50 p-4 rounded-xl flex flex-col justify-between hover:-translate-y-1 transition-transform shadow-sm">
          <div className="flex justify-between items-start text-secondary mb-4">
            <span className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] uppercase">Total Patients</span>
            <span className="material-symbols-outlined text-primary">group</span>
          </div>
          <div>
            <p className="font-headline-lg text-[32px] font-[800] leading-[1.2] text-on-surface">8.2k</p>
            <p className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] text-primary mt-1 flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">arrow_upward</span> 5% this month</p>
          </div>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant/50 p-4 rounded-xl flex flex-col justify-between hover:-translate-y-1 transition-transform shadow-sm">
          <div className="flex justify-between items-start text-secondary mb-4">
            <span className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] uppercase">Appointments</span>
            <span className="material-symbols-outlined text-primary">calendar_month</span>
          </div>
          <div>
            <p className="font-headline-lg text-[32px] font-[800] leading-[1.2] text-on-surface">452</p>
            <p className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] text-outline mt-1 flex items-center gap-1">Total this week</p>
          </div>
        </div>
        <div className="bg-primary-container text-on-primary-container p-4 rounded-xl flex flex-col justify-between hover:-translate-y-1 transition-transform shadow-md">
          <div className="flex justify-between items-start mb-4">
            <span className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] uppercase opacity-80">Today's Appts</span>
            <span className="material-symbols-outlined">today</span>
          </div>
          <div>
            <p className="font-headline-lg text-[32px] font-[800] leading-[1.2]">48</p>
            <p className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] opacity-80 mt-1">12 remaining</p>
          </div>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant/50 p-4 rounded-xl flex flex-col justify-between hover:-translate-y-1 transition-transform shadow-sm">
          <div className="flex justify-between items-start text-secondary mb-4">
            <span className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] uppercase">Surgeries</span>
            <span className="material-symbols-outlined text-primary">vaccines</span>
          </div>
          <div>
            <p className="font-headline-lg text-[32px] font-[800] leading-[1.2] text-on-surface">12</p>
            <p className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] text-outline mt-1 flex items-center gap-1">Scheduled today</p>
          </div>
        </div>
        <div className="bg-error-container text-on-error-container p-4 rounded-xl flex flex-col justify-between hover:-translate-y-1 transition-transform shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] uppercase opacity-80">Unread Msgs</span>
            <span className="material-symbols-outlined">chat</span>
          </div>
          <div>
            <p className="font-headline-lg text-[32px] font-[800] leading-[1.2]">5</p>
            <p className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] opacity-80 mt-1">Action required</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart Mockup */}
        <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-6 lg:col-span-2 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-title-md text-[18px] font-[700] leading-[1.4] text-on-surface">Daily Appointments</h3>
            <select className="bg-surface-container-low border-none rounded text-sm font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] text-secondary focus:ring-0 py-1 px-2">
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>
          <div className="h-64 relative flex items-end gap-2">
            <div className="w-full bg-secondary-container/30 h-12 rounded-t-sm relative group"><div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm"></div></div>
            <div className="w-full bg-secondary-container/50 h-24 rounded-t-sm relative group"><div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm"></div></div>
            <div className="w-full bg-primary/40 h-40 rounded-t-sm relative group"><div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm"></div></div>
            <div className="w-full bg-secondary-container/40 h-32 rounded-t-sm relative group"><div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm"></div></div>
            <div className="w-full bg-primary/60 h-48 rounded-t-sm relative group"><div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm"></div></div>
            <div className="w-full bg-secondary-container/60 h-20 rounded-t-sm relative group"><div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm"></div></div>
            <div className="w-full bg-secondary-container/30 h-16 rounded-t-sm relative group"><div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm"></div></div>
          </div>
          <div className="flex justify-between mt-2 text-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] text-outline px-1">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>

        {/* Pie Chart Mockup */}
        <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-6 shadow-sm flex flex-col">
          <h3 className="font-title-md text-[18px] font-[700] leading-[1.4] text-on-surface mb-6">Surgery Distribution</h3>
          <div className="flex-1 flex items-center justify-center relative">
            <div className="w-48 h-48 rounded-full shadow-inner" style={{ background: 'conic-gradient(from 0deg, #00483c 0% 35%, #96d2c2 35% 60%, #b4cad7 60% 85%, #e1e3e4 85% 100%)' }}></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 bg-surface-container-lowest rounded-full flex flex-col items-center justify-center shadow-sm">
                <span className="font-headline-lg text-[32px] font-[800] leading-[1.2] text-on-surface">12</span>
                <span className="font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] text-secondary">Today</span>
              </div>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em]">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary"></div><span>Orthopedics</span></div>
              <span className="text-on-surface font-bold">35%</span>
            </div>
            <div className="flex items-center justify-between font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em]">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-inverse-primary"></div><span>Cardiology</span></div>
              <span className="text-on-surface font-bold">25%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Doctors Management */}
        <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl overflow-hidden shadow-sm flex flex-col">
          <div className="p-6 border-b border-outline-variant/50 flex justify-between items-center bg-surface-bright">
            <h3 className="font-title-md text-[18px] font-[700] leading-[1.4] text-on-surface">Active Doctors</h3>
            <button className="text-primary hover:text-on-tertiary-fixed-variant font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em]">VIEW ALL</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface-container-low font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] text-secondary uppercase">
                <tr>
                  <th className="px-6 py-3 font-normal">Doctor</th>
                  <th className="px-6 py-3 font-normal">Specialty</th>
                  <th className="px-6 py-3 font-normal">Status</th>
                  <th className="px-6 py-3 font-normal text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30 font-body-md text-[14px] font-[400] leading-[1.5] text-on-surface">
                <tr className="hover:bg-surface-container-lowest transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img alt="Dr. Marcus" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuIMXYC_kW8bdA5mSBHuoUuiQtVzwBFHheT3y9-MEjsUpGPo-WjHSbRct5hhyBVVkWY1DegwiAR9heCAzrtcT5WubuqIote-KFS61sYrTALnqSU05TpqTloCRiDJZkW_A5lU60VO7-YZbgGqPRulYNohSsyxRyqVzIe8rfm6qWjSWnDjLcu_0KEtbU_m57ybE_2wifoAs7mmzMm2YbGskdt7f8bJop5mOhkXPFp82P6RLc9SHPvfVHrln-abSUYPoh2J0jds2hHKEQ" />
                    <span className="font-bold">Dr. Marcus Chen</span>
                  </td>
                  <td className="px-6 py-4 text-secondary">Cardiology</td>
                  <td className="px-6 py-4"><span className="bg-primary-container text-on-primary-container px-2 py-1 rounded text-xs font-semibold">Active</span></td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-secondary hover:text-primary"><span className="material-symbols-outlined text-[20px]">more_vert</span></button>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-lowest transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-xs">EL</div>
                    <span className="font-bold">Dr. Elena Rostova</span>
                  </td>
                  <td className="px-6 py-4 text-secondary">Neurology</td>
                  <td className="px-6 py-4"><span className="bg-surface-container-high text-on-surface px-2 py-1 rounded text-xs font-semibold">On Leave</span></td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-secondary hover:text-primary"><span className="material-symbols-outlined text-[20px]">more_vert</span></button>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-lowest transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img alt="Dr. Smith" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCL2motsSVz1_R16NS8BRlu_By0UMh8qBmrs4kJYXTmnX4VZAeqz36Z7-6BRKNGkgvdBfEqUtXwi-5SgYnHHs1rcpL_fsYhenafAHl5UnsfJExDb2gC103UxrxXDQGd1sUdyvOdmGYIRTKwDJWiqQMTHCypR43yEiKIWdbassyKZcK-BU5yVa4wboqPeHE-P1daY-vqowSzkN7ifYtPnzJKQtaO9U4D89IHgt4nmo5TE-iKlZrDZ_xo7rauuA4RR8tCYprG6W9R42Gx" />
                    <span className="font-bold">Dr. Avery Smith</span>
                  </td>
                  <td className="px-6 py-4 text-secondary">Orthopedics</td>
                  <td className="px-6 py-4"><span className="bg-primary-container text-on-primary-container px-2 py-1 rounded text-xs font-semibold">Active</span></td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-secondary hover:text-primary"><span className="material-symbols-outlined text-[20px]">more_vert</span></button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Today's Appointments */}
        <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl overflow-hidden shadow-sm flex flex-col">
          <div className="p-6 border-b border-outline-variant/50 flex justify-between items-center bg-surface-bright">
            <h3 className="font-title-md text-[18px] font-[700] leading-[1.4] text-on-surface">Upcoming Appointments</h3>
            <button className="text-primary hover:text-on-tertiary-fixed-variant font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em]">VIEW SCHEDULE</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface-container-low font-label-sm text-[10px] font-[800] leading-[1] tracking-[0.2em] text-secondary uppercase">
                <tr>
                  <th className="px-6 py-3 font-normal">Time</th>
                  <th className="px-6 py-3 font-normal">Patient</th>
                  <th className="px-6 py-3 font-normal">Doctor</th>
                  <th className="px-6 py-3 font-normal text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30 font-body-md text-[14px] font-[400] leading-[1.5] text-on-surface">
                <tr className="hover:bg-surface-container-lowest transition-colors">
                  <td className="px-6 py-4 font-bold text-primary">09:00 AM</td>
                  <td className="px-6 py-4 font-bold">John Doe</td>
                  <td className="px-6 py-4 text-secondary">Dr. Chen</td>
                  <td className="px-6 py-4 text-right"><span className="text-primary font-semibold text-xs flex items-center justify-end gap-1"><span className="material-symbols-outlined text-[16px]">check_circle</span> Confirmed</span></td>
                </tr>
                <tr className="hover:bg-surface-container-lowest transition-colors">
                  <td className="px-6 py-4 font-bold text-primary">09:30 AM</td>
                  <td className="px-6 py-4 font-bold">Jane Smith</td>
                  <td className="px-6 py-4 text-secondary">Dr. Smith</td>
                  <td className="px-6 py-4 text-right"><span className="text-secondary font-semibold text-xs flex items-center justify-end gap-1"><span className="material-symbols-outlined text-[16px]">schedule</span> Pending</span></td>
                </tr>
                <tr className="hover:bg-surface-container-lowest transition-colors">
                  <td className="px-6 py-4 font-bold text-primary">10:15 AM</td>
                  <td className="px-6 py-4 font-bold">Robert King</td>
                  <td className="px-6 py-4 text-secondary">Dr. Chen</td>
                  <td className="px-6 py-4 text-right"><span className="text-primary font-semibold text-xs flex items-center justify-end gap-1"><span className="material-symbols-outlined text-[16px]">check_circle</span> Confirmed</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}