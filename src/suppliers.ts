import { Schema, model } from 'mongoose';

export interface ISupplier {
    _id?: string;
    name: string;
    cif: string;
    email: string;
    phone?: string;
    address: string;
}

const supplierSchema = new Schema<ISupplier>({
    name: { type: String, required: true },
    cif: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: false },
    address: { type: String, required: true }
});

export const SupplierModel = model<ISupplier>('Supplier', supplierSchema);
