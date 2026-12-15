import BaseFormPresenter from "../../../base/BaseFormPresenter";

class SaleFormPresenter extends BaseFormPresenter {
     onChange(value, field) {
        
        this.change[field] = value;
        this.object[field] = value;
        this.view.setObject(this.object);
        this.view.setChange(this.change);

        if (field == "quantity" && value && Object.keys(this?.change?.items ?? {}).length > 0 ){
            console.log("1" + this.change)
            this.computeTotalAmount(this.change)
        }
        if (field == "amount_paid" && value){
            console.log("2" + this.change)
            this.computeChange(this.change);
        }
    }

    computeTotalAmount(change){
        const itemAmount = this.change.items.selling_price;
        console.log("c" + itemAmount);
        const itemQuantity = this.change.quantity;
        console.log("b" + itemQuantity);
        const totalAmount = itemAmount * itemQuantity;
        console.log("total" + totalAmount);   
        this.change.total_amount = totalAmount;
        this.object.total_amount = totalAmount;
        this.change.final_amount = totalAmount;
        this.object.final_amount = totalAmount;
    }

    computeChange(change){
        const finalAmount = this.change.final_amount;
        const amountPaid = this.change.amount_paid;
        const changee = amountPaid - finalAmount;
        console.log("total" + changee);   
        
        this.change.amount_change = changee;
        this.object.amount_change = changee;
    }
}

export function totalAmount(price, quantity) {
    const total = price * quantity;
    console.log(price + " x " + quantity + " = " + total);
    
}



// export function onChange(value, field) {
//     if (field == "quantity") {
//         const total = value * 2;
//         console.log("2 x " + value + " = " + total);
//     }
// }
export default SaleFormPresenter;
