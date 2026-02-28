import { SupplierModel, ISupplier } from './suppliers.js';

export const SupplierService = {

    async createSupplier(supplier: ISupplier) {
        const newSupplier = new SupplierModel(supplier);
        return await newSupplier.save();
    },

    async getAllSuppliers() {
        return await SupplierModel.find();
    },

    async getSupplierById(id: string) {
        return await SupplierModel.findById(id);
    },

    async updateSupplier(id: string, supplier: ISupplier) {
        return await SupplierModel.findByIdAndUpdate(id, supplier, { new: true });
    },

    async deleteSupplier(id: string) {
        return await SupplierModel.findByIdAndDelete(id);
    }

}

export default SupplierService;
