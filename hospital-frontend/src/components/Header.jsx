import { Link } from "react-router-dom";

export default function Header(){
    return (
        <header className="w-full overflow-hidden border-b-2">
            <div className=" flex items-center h-20 ">

                <Link to={"/"}>
                  <img className="w-32 object-contain cursor-pointer mx-8 px-1" src="./images/hospitalLogo.png" alt=""/>
                </Link>
           
               <div className="flex flex-col items-center flex-1 space-y-2 ">
                   <nav className="flex text-lg space-x-9">
                     <Link to={"/doctors"} className="border border-gray-300 rounded-xl px-6 py-2">Doctors</Link>
                     <Link to={"/patients"} className="border border-gray-300 rounded-xl px-6 py-2">Patients</Link>
                     <Link to={"/appointments"} className="border border-gray-300 rounded-xl px-6 py-2" >Appointments</Link>
                     <Link to={"/appointments/book"} className="border border-gray-300 rounded-xl px-6 py-2 bg-green-300" >Book Appointment</Link>
                  </nav>
               </div>

            </div>
           
        </header>

    
    );
}