import Footer from "./Footer";
import Header from "./Header";
import Middle from "./Middle";

export default function HomePage(){
    return(

        <div className="overflow-hidden" >
            <Header/>
            <main>
                <Middle/>
            </main>
            <Footer/>
        </div>
    );
}