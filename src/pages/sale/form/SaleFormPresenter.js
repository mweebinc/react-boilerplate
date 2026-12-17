import BaseFormPresenter from "../../../base/BaseFormPresenter";

class SaleFormPresenter extends BaseFormPresenter {
    constructor(view, getObjectUseCase, upsertUseCase, findObjectUseCase) {
        super(view, getObjectUseCase, upsertUseCase);
        this.findObjectUseCase = findObjectUseCase;
    }

    changeTotalamount(change) {
        

        const totalAmount = change;
        this.change.total_amount = totalAmount;
            this.object.total_amount = totalAmount;

            console.log(this.object.total_amount);
    }

    onChange(value, field) {

        this.change[field] = value;
        this.object[field] = value;
        this.view.setObject(this.object);
        this.view.setChange(this.change);
        console.log("this.object", this.object)

        // if (Object.keys(this?.change?.items ?? {}).length > 0) {
        //     console.log("quantity * product" + this.change)
        //     this.computeTotalAmount(this.change.items)
        // }

        if (Object.keys(this?.change?.discount ?? {}).length > 0) {
            console.log("total_amount * discount" + this.change)
            this.computeFinalAmount(this.change)
        }

        if (field == "amount_paid" && value) {
            console.log("amount paid - final amount" + this.change)
            this.computeChange(this.change);
        }

        if (field == "order_number" && value) {
            this.computeTotalAmount(this.change);
        }
    }


    async computeTotalAmount(change) {
        // const itemAmount = this.change.items.selling_price;
        // const itemQuantity = this.change.quantity;

        const records = await this.findObjectUseCase.execute("orders", {
            where: { order_number: change.order_number },
        });

        if(records.length < 0){
            return
        }

        console.log("abcdefghijklmnopqrstuv", records);
        let total = 10;
        records.forEach(element => {
            total += element.total_cost;

            console.log("first", element.total_cost, total);
                
        })

        this.changeTotalamount(total);
    try{
    
    }catch (error) {
            throw error; // rethrow the error to be caught by the caller
        }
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
        const itemQuantity = change.quantity;
        const productQuantity = change.items.stock_quantity;

        const newQuantity = productQuantity - itemQuantity;
        change.items.stock_quantity = newQuantity;

        await this.upsertUseCase.execute("products", change.items);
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
