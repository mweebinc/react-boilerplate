import BaseFormPresenter from "../../../base/BaseFormPresenter";
import UpdateObjectUseCase from "../../../usecases/object/UpdateObjectUseCase";

class SaleFormPresenter extends BaseFormPresenter {
    onChange(value, field) {

        this.change[field] = value;
        this.object[field] = value;
        this.view.setObject(this.object);
        this.view.setChange(this.change);

        if (field == "quantity" && value && Object.keys(this?.change?.items ?? {}).length > 0) {
            console.log("quantity * product" + this.change)
            this.computeTotalAmount(this.change)
        }

        if (Object.keys(this?.change?.discount ?? {}).length > 0) {
            console.log("total_amount * discount" + this.change)
            this.computeFinalAmount(this.change)
        }

        if (field == "amount_paid" && value) {
            console.log("amount paid - final amount" + this.change)
            this.computeChange(this.change);
        }

    }

    computeTotalAmount(change) {
        const itemAmount = this.change.items.selling_price;
        console.log("c" + itemAmount);
        const itemQuantity = this.change.quantity;
        console.log("b" + itemQuantity);
        const totalAmount = itemAmount * itemQuantity;
        console.log("total " + totalAmount);
        this.change.total_amount = totalAmount;
        this.object.total_amount = totalAmount;
    }

    computeFinalAmount(change) {
        const discount = this.change.discount.discount_amount;
        console.log("discount" + discount);
        const totalAmount = this.change.total_amount;
        console.log("total amount" + totalAmount);
        const finalAmount = totalAmount - (totalAmount * (discount / 100));
        console.log("final total " + finalAmount);
        this.change.final_amount = finalAmount;
        this.object.final_amount = finalAmount;
    }

    computeChange(change) {
        const finalAmount = this.change.final_amount;
        const amountPaid = this.change.amount_paid;
        const changee = amountPaid - finalAmount;
        console.log("total" + changee);

        this.change.amount_change = changee;
        this.object.amount_change = changee;
    }

    updateQuantity(change) {
        const itemQuantity = this.change.quantity;
        console.log("itemQuantity" , itemQuantity)
        const productQuantity = this.change.items.stock_quantity;
        console.log("productQuantity" + productQuantity)
        const newQuantity = productQuantity - itemQuantity;
        UpdateObjectUseCase("products", "stock_quantity", newQuantity)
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
        try {
            this.view.submitting();
            await this.save();
            await this.updateQuantity(this.change);
            this.view.submissionSuccess();
            this.view.showSuccessSnackbar("Successfully saved!");
        } catch (error) {
            this.view.submissionError(error);
            this.view.showError(error);
        }
    }
}
export default SaleFormPresenter;
