import BasePage from "../../base/BasePage";
import NavBar from "../../components/Navbar";

class HomePage extends BasePage {

    render(){
        return(
            <>
                <NavBar className="shadow-sm"/>
                <pre>
                    eme 1:
                    best seller na product
                    based on dami ng same product na nabili on da month
                    from orders collection
                </pre>
                <br></br>
                <pre>
                    eme 2:
                    endangered species
                    yung malalapit namn maubos na stock quantity
                    based on stock_quantity=min_stock sa products
                </pre>
                <br></br>
                <pre>
                    eme 3:
                    kita kita
                    basad on final amount ng sales sa araw na yun
                </pre>
                <br></br>
                <pre>
                    eme 4:
                    to be added: expiry ng mga na eexpire na products
                </pre>
                <br></br>
                <pre>
                    eme 5:
                    where when why house
                    nakakabaliw isepen ng collection ng warehouse pwede ba wag na?
                </pre>
                <br></br>
                <pre>
                    eme 6:
                    mga ayaw i add na collection:
                    taxes,
                    promos,
                    puregold card ,
                    cashback?
                </pre>
            </>
        );
    }
}

export default HomePage;