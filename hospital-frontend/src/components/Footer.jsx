import { Link } from "react-router-dom";

export default function Footer(){
   return (
    <footer className="w-full border-t-2 min-h-10">
        <div className=" flex items-center mx-4 px-5 py-1 ">
           
           <img className="w-32 object-contain cursor-pointer py-4" src="./images/hospitalLogo.png" alt=""/>
            
           <div className="flex flex-col items-center flex-1 space-y-2">
               <Link to={"/about"} className="underline">About us</Link>
               <p className="text-xm ">
                   &copy; 2025 Fortis Healthcare. All rights reserved.
               </p>
           </div>

        </div>
    </footer>
   );
}