import BaseFormPresenter from "../../../base/BaseFormPresenter";

class SalesFormPresenter extends BaseFormPresenter {
  onChange(value, field) {
    console.log("this.change", this.change)
    console.log("this.object", this.object)
    
        this.change[field] = value;
        this.object[field] = value;
        this.view.setObject(this.object);
        this.view.setChange(this.change);

    if(field== "quantity" && value && Object.keys(this?.change?.items ?? {}).length > 0){
            this.computeTotalAmount(this.change)
            
    }
    }

    // computeTotalAmount(change){
    //     console.log("changes",change)
    //     const itemAmount = this.change.items.selling_price;
    //     console.log("itemAmount",itemAmount)
    //     const quantity = change.quantity
    //     console.log("quantity",quantity)
    //     const totalAmount = itemAmount * quantity
    //     console.log("total",totalAmount)
    // }
    
    computeTotalAmount(change) {
    console.log("changes", change);

    const itemAmount = change.items.selling_price;
    const quantity = change.quantity;
    const totalAmount = itemAmount * quantity;

    this.change.total_amount = totalAmount;
    this.object.total_amount = totalAmount;
    console.log("total", totalAmount);
}
}


export default SalesFormPresenter;
