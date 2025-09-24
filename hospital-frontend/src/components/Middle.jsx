export default function Middle(){
    return (
       <div className="flex">
            <img className="w-full h-[645px]"
            src="./images/main.png" alt=""/>

            <div className="absolute flex justify-center items-center  h-[645px] w-full">
               <div className="flex flex-col shadow rounded-xl  text-center p-5 bg-white/20 ">
                   <h1 className="text-5xl font-bold mb-4">Healthcare for Good</h1>
                   <h1 className="text-5xl font-bold">Today.Tomorrow. Always</h1>
               </div>
            </div>

       </div>
        
    );
}