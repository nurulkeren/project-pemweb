import React from "react";
import { IoPersonAdd } from "react-icons/io5";
import { FaUserDoctor,FaCashRegister } from "react-icons/fa6";
import { GiMedicines } from "react-icons/gi";
import { FaHospitalUser, FaChartBar, FaArchive, FaChevronDown  } from "react-icons/fa";
import { TbStethoscope } from "react-icons/tb";
import logo from "../assets/logo.png";

function Sidebar({ setPage }) {
  const [openMenu, setOpenMenu] = React.useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

return (
    <div className="sidebar">
      <div className="sidebar-header">
      {/* <h2>Neo Clinic</h2> */}
      <img src={logo} alt="logo"  width={"100%"} height={"200px"}/>
      </div>

      <div className="sidebar-menu">
        <button 
        onClick={() => setPage("dashboard")}
        className="flex items-left justify-left gap-2 h-10"
        >
          <FaChartBar className="w-5 h-5" />
          <span className="flex items-left">Dashboard</span>
        </button>

        <button
        onClick={() => setPage("patients")}
          className="flex items-left justify-left gap-2 h-10"
        >
          <IoPersonAdd className="w-5 h-5" />
          <span className="flex items-left">Patients</span>
        </button>

        <button 
        onClick={() => setPage("visits")}
        className="flex items-left justify-left gap-2 h-10"
        >
           <FaHospitalUser  className="w-5 h-5" />
           <span className="flex items-left">Encounter</span>
        </button>

        <button 
        onClick={() => setPage("examination")}
        className="flex items-left justify-left gap-2 h-10"
        >
          <TbStethoscope className="w-5 h-5" />
          <span className="flex items-left">Pemeriksaan</span>
        </button>

        <button 
        onClick={() => setPage("farmasi")}
        className="flex items-left justify-left gap-2 h-10"
        >
          <GiMedicines className="w-5 h-5" />
          <span className="flex items-left">Farmasi</span>
        </button>

        <button 
        onClick={() => setPage("payments")}
        className="flex items-left justify-left gap-2 h-10"
        >
          <FaCashRegister className="w-5 h-5" />
          <span className="flex items-left">Payment</span>
        </button>

        <div>
          <button
            onClick={() => toggleMenu("master")}
            className="flex items-center justify-between w-full px-3 py-2 hover:bg-gray-800 rounded"
          >
            <div className="flex items-center gap-2">
              <FaArchive className="w-5 h-5" />
              <span>Master Data</span>
            </div>

            <FaChevronDown
              className={`transition-transform ${
                openMenu === "master" ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              openMenu === "master" ? "max-h-40" : "max-h-0"
            }`}
          >
            <div className="ml-8 mt-2 space-y-1 text-sm">
              <button
                onClick={() => setPage("doctor")}
                className="block w-full text-left px-2 py-1 hover:bg-gray-700 rounded"
              >
                Master Doctor
              </button>

              <button
                onClick={() => setPage("tarif")}
                className="block w-full text-left px-2 py-1 hover:bg-gray-700 rounded"
              >
                Master Tarif
              </button>

              <button
                onClick={() => setPage("obat")}
                className="block w-full text-left px-2 py-1 hover:bg-gray-700 rounded"
              >
                Master Obat
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Sidebar;