import BaseFormPresenter from "../../../base/BaseFormPresenter";

class SaleFormPresenter extends BaseFormPresenter {
    constructor(view, getObjectUseCase, upsertUseCase, findObjectUseCase) {
        super(view, getObjectUseCase, upsertUseCase);
        this.findObjectUseCase = findObjectUseCase;
    }

    onChange(value, field) {
        this.change[field] = value;
        this.object[field] = value;
        this.view.setObject(this.object);
        this.view.setChange(this.change);

        if (Object.keys(this?.change?.items ?? {}).length > 0) {
        //     if (this.change.items.quantity == 5){
        //         console.log("nope", this.change.items.quantity);
        //     return
        // }
        // console.log("yep", this.change.items.quantity);
            console.log("computeTotalAmount", this.change)
            this.computeTotalAmount(this.change)
        }

        if (Object.keys(this?.change?.discount ?? {}).length > 0) {
            console.log("computeFinalAmount", this.change)
            this.computeFinalAmount(this.change)
        }

        if (field == "amount_paid" && value) {
            console.log("computeChange", this.change)
            this.computeChange(this.change);
        }
    }


    computeTotalAmount(change) {
        const productList = change.items;
        var totalAmount = 0;

        productList.forEach(element => {
            const productCost = element.name.selling_price;
            const quantity = element.quantity;

            element.total_cost = productCost * quantity;
            totalAmount = totalAmount + (productCost * quantity);

            console.log("total", totalAmount)
        });


        this.change.total_amount = totalAmount;
        this.object.total_amount = totalAmount;

        console.log("productList", productList);
        console.log("totalAmount", totalAmount);
        console.log("total amount input", this.change.total_amount);
    }

    computeFinalAmount(change) {
        const discount = this.change.discount.discount_amount;
        const totalAmount = this.change.total_amount;

        const finalAmount = totalAmount - (totalAmount * (discount / 100));

        this.change.final_amount = finalAmount;
        this.object.final_amount = finalAmount;
    }

    computeChange(change) {
        const finalAmount = this.change.final_amount;
        const amountPaid = this.change.amount_paid;
        const changee = amountPaid - finalAmount;

        if (changee < 0) {
            this.change.amount_change = "kulang";
            this.object.amount_change = "kulang";
        } else {
            this.change.amount_change = changee;
            this.object.amount_change = changee;
        }
    }



    async updateQuantity(change) {  
        const productList = change.items;

        productList.forEach(element => {
            const productQuantity = element.name.stock_quantity;
            const itemQuantity = element.quantity;

            const newQuantity = productQuantity - itemQuantity;
            element.name.stock_quantity = newQuantity;
            this.upsertUseCase.execute("products", element.name);

            element.order_number = this.object.order_number
            element.name.name = element.name.name
            this.upsertUseCase.execute("orders", element);

            console.log("for order_number input", element.order_number);
            console.log("for product name", element.name);
            console.log("for order_number object", this.object.order_number);
            console.log("for order_number change", this.change.order_number);
            console.log("for order", element)
            console.log("for product", element.name)
            
        });

        
    }

    async save() {
        const collection = this.view.getCollectionName();
        if (this.object.id) {
            this.change.id = this.object.id;
            const schema = this.view.getSchema(collection);
            Object.keys(schema.fields).forEach(field => {
                const property = schema.fields[field];
                if (property.change) {
                    this.change[field] = this.change[field] || this.object[field];
                }
            });

        }
        try {
            await this.updateQuantity(this.change);
            const object = await this.upsertUseCase.execute(collection, this.change);
            this.object = object;
            this.change = {};
            this.view.setObject(this.object);

        } catch (error) {
            throw error; // rethrow the error to be caught by the caller
        }
    }

    async submit() {
        if (Object.values(this.change).length === 0) {
            this.view.showSuccessSnackbar("Successfully saved!");
            return;
        }
        if (this.change.amount_paid < this.change.final_amount) {
            return
        }
        try {
            this.view.submitting();
            if (this.change.amount_change >= 0) {
                console.log("saving")
                await this.save();
            }
            this.view.submissionSuccess();
            this.view.showSuccessSnackbar("Successfully saved!");

            this.view.navigateTo("/sales/sales");
        } catch (error) {
            this.view.submissionError(error);
            this.view.showError(error);
        }
    }
}
export default SaleFormPresenter;
