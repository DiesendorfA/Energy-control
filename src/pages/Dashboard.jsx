import { useState } from 'react'

function Dashboard() {
  const [hoveredTopNav, setHoveredTopNav] = useState(null)
  const [hoveredBottomNav, setHoveredBottomNav] = useState(null)

  return (
    <div className="min-h-screen flex flex-col items-center" style={{ background: 'var(--colors-bg-white)' }}>
      {/* Top Navigation - Fixed on Mobile */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50" style={{ background: 'var(--colors-bg-white)', padding: '10px' }}>
        <div className="flex items-center justify-between gap-2 rounded-[10px]" style={{ background: 'var(--colors-bg-grey)', padding: '10px 15px', height: '66px' }}>
          <img src="/img/logo-mobile.svg" alt="Ddorf Energy" style={{ width: '49px', height: '46px' }} />
          <button className="flex flex-col items-center justify-center gap-1 rounded-[15px] font-primary font-medium" style={{ color: 'var(--colors-fonts)', fontSize: '12px', padding: '5px 10px', minWidth: '60px' }}>
            <img src="/img/nav-menu/home-deactive.svg" alt="" style={{ width: '24px', height: '24px' }} />
            Home
          </button>
          <button className="flex flex-col items-center justify-center gap-1 rounded-[15px] font-primary font-medium" style={{ color: 'var(--colors-fonts)', fontSize: '12px', padding: '5px 10px', minWidth: '60px' }}>
            <img src="/img/nav-menu/forecast-deactive.svg" alt="" style={{ width: '24px', height: '24px' }} />
            Forecast
          </button>
          <button className="flex flex-col items-center justify-center gap-1 rounded-[15px] font-primary font-medium" style={{ color: 'var(--colors-fonts)', fontSize: '12px', padding: '5px 10px', minWidth: '60px' }}>
            <img src="/img/nav-menu/history-deactive.svg" alt="" style={{ width: '24px', height: '24px' }} />
            History
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div style={{ width: '100%', maxWidth: '1210px', paddingTop: 0 }} className="px-[10px] mt-[90px] mb-[90px] md:px-5 md:mt-0 md:mb-0">
        {/* Header with Logo and Navigation - Desktop Only */}
        <div className="hidden md:flex items-center justify-between relative" style={{ marginTop: '20px', marginBottom: '20px' }}>
          <img src="/img/logotype.svg" alt="Ddorf Energy" style={{ width: '233px', height: '64px' }} />

          <div className="absolute left-1/2 transform -translate-x-1/2 flex gap-2 rounded-[20px]" style={{ background: 'var(--colors-bg-grey)', padding: '15px 20px' }}>
            <button
              className="flex items-center gap-2 rounded-[15px] font-primary font-medium"
              style={{ color: 'var(--colors-fonts)', fontSize: '16px', padding: '5px 15px' }}
              onMouseEnter={() => setHoveredTopNav('home')}
              onMouseLeave={() => setHoveredTopNav(null)}
            >
              <img src={hoveredTopNav === 'home' ? "/img/nav-menu/home-active.svg" : "/img/nav-menu/home-deactive.svg"} alt="" style={{ width: '24px', height: '24px' }} />
              Home
            </button>
            <button
              className="flex items-center gap-2 rounded-[15px] font-primary font-medium"
              style={{ color: 'var(--colors-fonts)', fontSize: '16px', padding: '5px 15px' }}
              onMouseEnter={() => setHoveredTopNav('forecast')}
              onMouseLeave={() => setHoveredTopNav(null)}
            >
              <img src={hoveredTopNav === 'forecast' ? "/img/nav-menu/forecast-active.svg" : "/img/nav-menu/forecast-deactive.svg"} alt="" style={{ width: '24px', height: '24px' }} />
              Forecast
            </button>
            <button
              className="flex items-center gap-2 rounded-[15px] font-primary font-medium"
              style={{ color: 'var(--colors-fonts)', fontSize: '16px', padding: '5px 15px' }}
              onMouseEnter={() => setHoveredTopNav('history')}
              onMouseLeave={() => setHoveredTopNav(null)}
            >
              <img src={hoveredTopNav === 'history' ? "/img/nav-menu/history-active.svg" : "/img/nav-menu/history-deactive.svg"} alt="" style={{ width: '24px', height: '24px' }} />
              History
            </button>
          </div>
        </div>

        {/* Devices Section - Inner Container */}
        <div className="rounded-[10px] md:rounded-[20px]" style={{ background: 'var(--colors-bg-grey)', padding: '20px', width: '100%', maxWidth: '1160px', margin: '0 auto' }}>
          <h2 className="font-secondary font-medium text-[20px] md:text-[26px]" style={{ color: 'var(--colors-fonts)', marginBottom: '20px' }}>Devices</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ marginBottom: '40px' }}>
            {/* Smart Meter Card */}
            <div className="p-6 rounded-[10px] relative" style={{ background: 'var(--colors-bg-white)', maxHeight: '215px' }}>
              <div className="flex justify-between items-start" style={{ marginBottom: '20px' }}>
                <h3 className="font-primary font-medium text-[16px]" style={{ color: 'var(--colors-fonts)' }}>Smart meter</h3>
                <span className="px-3 py-1 rounded-[10px] font-primary font-medium text-[14px] md:text-[12px]" style={{ background: 'var(--colors-bg-grey)', color: 'var(--colors-green-dark)' }}>
                  running
                </span>
              </div>

              <div style={{ marginBottom: '60px' }}>
                <div className="flex justify-between" style={{ marginBottom: '10px' }}>
                  <span className="font-primary text-[14px]" style={{ color: 'var(--colors-fonts-second)' }}>Production</span>
                  <span className="font-primary font-medium text-[14px]" style={{ color: 'var(--colors-fonts)' }}>1604 W</span>
                </div>
                <div className="flex justify-between" style={{ marginBottom: '10px' }}>
                  <span className="font-primary text-[14px]" style={{ color: 'var(--colors-fonts-second)' }}>Consumption</span>
                  <span className="font-primary font-medium text-[14px]" style={{ color: 'var(--colors-fonts)' }}>1604 W</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-primary text-[14px]" style={{ color: 'var(--colors-fonts-second)' }}>Feed-in</span>
                  <span className="font-primary font-medium text-[14px]" style={{ color: 'var(--colors-fonts)' }}>2 W</span>
                </div>
              </div>

              <button className="flex items-center gap-2 font-primary font-medium absolute text-[14px]" style={{ color: 'var(--colors-fonts-second)', right: '20px', bottom: '20px' }}>
                <img src="/img/setting.svg" alt="" style={{ width: '24px', height: '24px' }} />
                Settings
              </button>
            </div>

            {/* Battery Card */}
            <div className="p-6 rounded-[10px] relative" style={{ background: 'var(--colors-bg-white)', maxHeight: '215px' }}>
              <div className="flex justify-between items-start" style={{ marginBottom: '20px' }}>
                <h3 className="font-primary font-medium text-[16px]" style={{ color: 'var(--colors-fonts)' }}>Battery, SMA</h3>
                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded-[10px] font-primary font-medium flex items-center gap-1 text-[14px] md:text-[12px]" style={{ background: 'var(--colors-green-light)', color: 'var(--colors-green-dark)' }}>
                    <img src="/img/battery.svg" alt="" style={{ width: '20px', height: '20px' }} />
                    58%
                  </span>
                  <span className="px-3 py-1 rounded-[10px] font-primary font-medium text-[14px] md:text-[12px]" style={{ background: 'var(--colors-bg-grey)', color: 'var(--colors-green-dark)' }}>
                    running
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '60px' }}>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <img src="/img/charging.svg" alt="" style={{ width: '24px', height: '24px' }} />
                    <span className="font-primary text-[14px]" style={{ color: 'var(--colors-fonts-second)' }}>Charging</span>
                  </div>
                  <span className="font-primary font-medium text-[14px]" style={{ color: 'var(--colors-fonts)' }}>1604 W</span>
                </div>
              </div>

              <button className="flex items-center gap-2 font-primary font-medium absolute text-[14px]" style={{ color: 'var(--colors-fonts-second)', right: '20px', bottom: '20px' }}>
                <img src="/img/setting.svg" alt="" style={{ width: '24px', height: '24px' }} />
                Settings
              </button>
            </div>
          </div>

          {/* Other Devices Section */}
          <div>
            <div className="flex justify-between items-center" style={{ marginBottom: '20px' }}>
              <h3 className="font-secondary font-medium text-[16px] md:text-[20px]" style={{ color: 'var(--colors-fonts)' }}>Other Devices</h3>
              <div className="flex gap-2">
                <button className="flex items-center rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-bg-white)', color: 'var(--colors-fonts)', padding: '7px 12px', gap: '7px', whiteSpace: 'nowrap' }}>
                  <img src="/img/priority.svg" alt="" style={{ width: '24px', height: '24px' }} />
                  Priority
                </button>
                <button className="flex items-center rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-bg-white)', color: 'var(--colors-fonts)', padding: '7px 12px', gap: '7px', whiteSpace: 'nowrap' }}>
                  <img src="/img/add-device.svg" alt="" style={{ width: '24px', height: '24px' }} />
                  Add Device
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Wallbox */}
              <div className="p-6 rounded-[10px] relative" style={{ background: 'var(--colors-bg-white)', maxHeight: '161px' }}>
                <div className="flex justify-between items-start" style={{ marginBottom: '20px' }}>
                  <h3 className="font-primary font-medium text-[16px]" style={{ color: 'var(--colors-fonts)' }}>Wallbox</h3>
                  <span className="font-primary font-medium text-[14px]" style={{ color: 'var(--colors-fonts)' }}>2000 W</span>
                </div>

                <div className="flex gap-2" style={{ marginBottom: '60px' }}>
                  <button className="rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-bg-grey)', color: 'var(--colors-fonts-second)', padding: '5px 10px', height: '30px' }}>
                    Off
                  </button>
                  <button className="rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-green-light)', color: 'var(--colors-fonts)', padding: '5px 10px', height: '30px' }}>
                    On
                  </button>
                  <button className="rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-blue-light)', color: 'var(--colors-fonts)', padding: '5px 10px', height: '30px' }}>
                    Surplus
                  </button>
                  <button className="rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-blue-light)', color: 'var(--colors-fonts)', padding: '5px 10px', height: '30px' }}>
                    Smart
                  </button>
                </div>

                <button className="flex items-center gap-2 font-primary font-medium absolute text-[14px]" style={{ color: 'var(--colors-fonts-second)', right: '20px', bottom: '20px' }}>
                  <img src="/img/setting.svg" alt="" style={{ width: '24px', height: '24px' }} />
                  Settings
                </button>
              </div>

              {/* Heat Pump */}
              <div className="p-6 rounded-[10px] relative" style={{ background: 'var(--colors-bg-white)', maxHeight: '161px' }}>
                <div className="flex justify-between items-start" style={{ marginBottom: '20px' }}>
                  <h3 className="font-primary font-medium text-[16px]" style={{ color: 'var(--colors-fonts)' }}>Heat Pump</h3>
                  <span className="font-primary font-medium text-[14px]" style={{ color: 'var(--colors-fonts)' }}>300 W</span>
                </div>

                <div className="flex gap-2" style={{ marginBottom: '60px' }}>
                  <button className="rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-bg-grey)', color: 'var(--colors-fonts-second)', padding: '5px 10px', height: '30px' }}>
                    Off
                  </button>
                  <button className="rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-blue-light)', color: 'var(--colors-fonts)', padding: '5px 10px', height: '30px' }}>
                    Schedule
                  </button>
                  <button className="rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-green-light)', color: 'var(--colors-fonts)', padding: '5px 10px', height: '30px' }}>
                    On
                  </button>
                  <button className="rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-blue-light)', color: 'var(--colors-fonts)', padding: '5px 10px', height: '30px' }}>
                    Smart
                  </button>
                </div>

                <button className="flex items-center gap-2 font-primary font-medium absolute text-[14px]" style={{ color: 'var(--colors-fonts-second)', right: '20px', bottom: '20px' }}>
                  <img src="/img/setting.svg" alt="" style={{ width: '24px', height: '24px' }} />
                  Settings
                </button>
              </div>

              {/* Switch 1 */}
              <div className="p-6 rounded-[10px] relative" style={{ background: 'var(--colors-bg-white)', maxHeight: '161px' }}>
                <div className="flex justify-between items-start" style={{ marginBottom: '20px' }}>
                  <h3 className="font-primary font-medium text-[16px]" style={{ color: 'var(--colors-fonts)' }}>Switch 1</h3>
                  <span className="font-primary font-medium text-[14px]" style={{ color: 'var(--colors-fonts)' }}>200 W</span>
                </div>

                <div className="flex gap-2" style={{ marginBottom: '60px' }}>
                  <button className="rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-bg-grey)', color: 'var(--colors-fonts-second)', padding: '5px 10px', height: '30px' }}>
                    Off
                  </button>
                  <button className="rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-blue-light)', color: 'var(--colors-fonts)', padding: '5px 10px', height: '30px' }}>
                    Schedule
                  </button>
                  <button className="rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-green-light)', color: 'var(--colors-fonts)', padding: '5px 10px', height: '30px' }}>
                    On
                  </button>
                  <button className="rounded-[10px] font-primary font-medium text-[14px]" style={{ background: 'var(--colors-blue-light)', color: 'var(--colors-fonts)', padding: '5px 10px', height: '30px' }}>
                    Smart
                  </button>
                </div>

                <button className="flex items-center gap-2 font-primary font-medium absolute text-[14px]" style={{ color: 'var(--colors-fonts-second)', right: '20px', bottom: '20px' }}>
                  <img src="/img/setting.svg" alt="" style={{ width: '24px', height: '24px' }} />
                  Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed md:bottom-5 left-0 right-0 z-50 md:left-auto md:right-auto md:bg-transparent" style={{ bottom: '0', background: 'var(--colors-bg-white)', padding: '10px' }}>
        <div className="flex justify-center gap-2 rounded-[10px] md:rounded-[20px] md:h-auto" style={{ background: 'var(--colors-bg-grey)', padding: '15px 20px', height: '66px' }}>
          <button
            className="flex items-center gap-2 rounded-[15px] font-primary font-medium md:flex-row flex-col justify-center"
            style={{ color: 'var(--colors-fonts)', fontSize: '16px', padding: '5px 15px' }}
            onMouseEnter={() => setHoveredBottomNav('dashboard')}
            onMouseLeave={() => setHoveredBottomNav(null)}
          >
            <img src={hoveredBottomNav === 'dashboard' ? "/img/nav-menu/dashboard-active.svg" : "/img/nav-menu/dashboard-deactive.svg"} alt="" style={{ width: '24px', height: '24px' }} />
            <span className="text-xs md:text-base">Dashboard</span>
          </button>
          <button
            className="flex items-center gap-2 rounded-[15px] font-primary font-medium md:flex-row flex-col justify-center"
            style={{ color: 'var(--colors-fonts)', fontSize: '16px', padding: '5px 15px' }}
            onMouseEnter={() => setHoveredBottomNav('devices')}
            onMouseLeave={() => setHoveredBottomNav(null)}
          >
            <img src="/img/nav-menu/devices-active.svg" alt="" style={{ width: '24px', height: '24px' }} />
            <span className="text-xs md:text-base">Devices</span>
          </button>
          <button
            className="flex items-center gap-2 rounded-[15px] font-primary font-medium md:flex-row flex-col justify-center"
            style={{ color: 'var(--colors-fonts)', fontSize: '16px', padding: '5px 15px' }}
            onMouseEnter={() => setHoveredBottomNav('settings')}
            onMouseLeave={() => setHoveredBottomNav(null)}
          >
            <img src={hoveredBottomNav === 'settings' ? "/img/nav-menu/settings-active.svg" : "/img/nav-menu/setting-deactive.svg"} alt="" style={{ width: '24px', height: '24px' }} />
            <span className="text-xs md:text-base">Settings</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
