import BasePage from "../../base/BasePage";
import NavBar from "../../components/Navbar";
import Dashboard from "./Dashboard";

class HomePage extends BasePage {

    render(){
        return(
            <> 
                <NavBar className="shadow-sm"/>
                <Dashboard/>
               
            </>
        );
    }
}

export default HomePage;