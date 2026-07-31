import { LogOut, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { downloadBackup } from "../services/backupService";
import NotificationBell from "../../components/NotificationBell";


export default function Topbar() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();



  const handleLogout = () => {

    logout();

    navigate("/login");

  };



  const handleBackup = async () => {

    try {

      const data = await downloadBackup();


      const blob = new Blob(
        [JSON.stringify(data, null, 2)],
        {
          type: "application/json",
        }
      );


      const url = URL.createObjectURL(blob);


      const link = document.createElement("a");


      link.href = url;


      link.download = `BuildPilot-Backup-${
        new Date().toISOString().split("T")[0]
      }.json`;



      document.body.appendChild(link);


      link.click();


      document.body.removeChild(link);


      URL.revokeObjectURL(url);


    } catch (err) {

      console.error(err);

      alert("Backup failed.");

    }

  };



  return (

    <header className="
      flex
      flex-col
      gap-4
      rounded-2xl
      bg-white
      p-5
      shadow-sm
      md:flex-row
      md:items-center
      md:justify-between
    ">


      <div>

        <h2 className="text-3xl font-bold">

          Welcome back, {user?.name} 👋

        </h2>


        <p className="text-slate-500">

          Here's what's happening on your projects today.

        </p>


      </div>



      <div className="
        flex
        flex-wrap
        items-center
        gap-3
      ">



        <button
          onClick={handleBackup}
          className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-blue-600
            px-4
            py-2
            font-medium
            text-white
            transition
            hover:bg-blue-700
          "
        >

          <Download size={18} />

          Backup

        </button>




        {/* Invoice / System Notifications */}

        <NotificationBell />




        <div
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-blue-600
            font-bold
            text-white
          "
        >

          {user?.name?.charAt(0)?.toUpperCase()}

        </div>





        <button
          onClick={handleLogout}
          className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-red-600
            px-4
            py-2
            font-medium
            text-white
            transition
            hover:bg-red-700
          "
        >

          <LogOut size={18} />

          Logout

        </button>



      </div>



    </header>

  );

}