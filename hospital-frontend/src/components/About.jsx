import Footer from "./Footer";
import Header from "./Header";


export default function About(){
    return (
       <div>
        <Header/>
        <div className="py-2 mx-9 px-9 mt-4">
            <h1 className=" text-3xl mb-4">About Us</h1>
            <p className="text-xm">
                <b>Fortis Healthcare Limited</b> is a leading integrated healthcare delivery service provider in India. The healthcare verticals of the company primarily comprise hospitals, diagnostics, and day care specialty facilities. Currently, the company operates 33 healthcare facilities (including JVs and O&M facilities) across 11 states. The Company’s network comprises over 5,700 operational beds (including O&M beds) and 400 diagnostics labs.
            </p>
        </div>
          
          {/* vision & mission */}
        <div className="flex flex-col md:flex-row items-center gap-6 mt-7 mb-7 mx-8 px-8">
            <div className="flex-1 border-2 shadow border-purple-100 rounded-xl mx-8 px-8 py-3 bg-blue-50">
                <h1 className=" text-center text-2xl text-purple-400 font-bold ">Vision</h1>
                <p className="text-center text-lg">To create a world-class integrated healthcare delivery system in India, entailing the finest medical skills combined with compassionate patient care.</p>
            </div>

            <div className="flex-1 border-2 shadow border-purple-100 rounded-xl mx-8 px-8 py-3 bg-blue-50">
                <h1 className="text-center text-2xl text-purple-400 font-bold">Mission</h1>
                <p className="text-center text-lg mb-6">To be a globally respected healthcare organisation known for Clinical Excellence and Distinctive Patient Care.</p>
            </div>
        </div>

        <div className="py-2 mx-9 px-9 mt-4">
          <h1 className=" text-3xl ">Our Values</h1>
        </div>

        {/* values */}

        <div className="flex flex-col md:flex-row items-center gap-6 mt-7 mb-7 mx-8 px-8">
            <div className="flex-1 border-2 shadow border-gray-200 rounded-xl mx-8 px-8 py-3 bg-purple-100">
                <h1 className=" text-center text-2xl text-black font-bold ">Patient Centricity</h1>
                <ul className=" text-sm list-disc mb-3">
                    <li>Commit to ‘best outcomes and experience’ for our patients.</li>
                    <li>Treat patients and their caregivers with compassion, care.</li>
                    <li>Our patients’ needs will come first.</li>
                </ul>
            </div>

            <div className="flex-1 border-2 shadow border-gray-200 rounded-xl mx-8 px-8 py-3 bg-purple-100">
                <h1 className="text-center text-2xl text-black font-bold">Integrity</h1>
                <ul className=" text-sm list-disc mb-9">
                    <li>Be principled, open and honest.</li>
                    <li>Model and live our ‘Values’.</li>
                    <li>Demonstrate moral courage to speak up and do the right things.</li>
                </ul>
            </div>

            <div className="flex-1 border-2 shadow border-gray-200 rounded-xl mx-8 px-8 py-3 bg-purple-100">
                <h1 className="text-center text-2xl text-black font-bold">Teamwork</h1>
                 <ul className=" text-sm list-disc">
                    <li>Proactively support each other and operate as one team.</li>
                    <li>Respect and value people at all levels with different opinions, experiences and backgrounds.</li>
                    <li>Demonstrate moral courage to speak up and do the right things.</li>
                </ul>
            </div>
        </div>

        <Footer/>
       </div>
    );
}