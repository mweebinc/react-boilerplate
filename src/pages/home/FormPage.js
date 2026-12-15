import BasePage from "../../base/BasePage";
import CollectionFomPage from "../collection-form/CollectionFormPage"
import NavBar from "../../components/Navbar";

class FormPage extends BasePage {

  render() {

    return (
      <>
        <NavBar className="shadow-sm" />
        <h1>Form Page ito</h1>
        <CollectionFomPage />
      </>
    );
  }
}

export default FormPage;