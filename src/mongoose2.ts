import mongoose from 'mongoose';
import { SupplierModel } from './suppliers.js';
import SupplierService from './services.js';

async function runDemo() {
    try {
        // --- 1. CONNECTION ---
        await mongoose.connect('mongodb://localhost:27017/ea_mongoose');
        console.log('🚀 Connected to MongoDB');

        // --- 2. CLEANING (Idempotency) ---
        // Engineering Rule: Tests/Demos must be repeatable.
        console.log('🧹 Cleaning database...');
        await SupplierModel.deleteMany({});

        // --- 3. SEEDING (The missing part) ---
        console.log('🌱 Seeding data...');

        const supplier1 = await SupplierService.createSupplier({
            name: "Mercadona",
            cif: "B12345678",
            email: "contacto@mercadona.com",
            phone: "123456789",
            address: "Calle Juan Roig 23"
        });
        console.log("Proveedor 1 creado:\n", supplier1);

        const supplier2 = await SupplierService.createSupplier({
            name: "Lidl",
            cif: "A87654321",
            email: "info@lidl.com",
            address: "Avenida Lidl 36"
        });
        console.log("Proveedor 2 creado:\n", supplier2);

        const allSuppliers = await SupplierService.getAllSuppliers();
        console.table(allSuppliers.map(supplier => ({ id: supplier._id, name: supplier.name, cif: supplier.cif })));

        const foundSupplier = await SupplierService.getSupplierById(supplier1._id);
        console.log("Proveedor encontrado por ID ", supplier1._id, ":", foundSupplier?.name);

        console.log("Cambiando datos de un proveedor existente");
        const supplierCorrecto = {
            name: "Mercado NA",
            cif: "B12345678",
            email: "mercadosna@gmail.com",
            address: "Calle Pepito Perez 456"
        };
        const updatedSupplier = await SupplierService.updateSupplier(supplier1._id, supplierCorrecto);
        console.log("Proveedor actualizado:\n", updatedSupplier);

        const finalsSuppliers = await SupplierService.getAllSuppliers();
        console.log("Lista de proveedores:");
        console.table(finalsSuppliers.map(supplier => ({ id: supplier._id, name: supplier.name, cif: supplier.cif })));

        const deletedSupplier = await SupplierService.deleteSupplier(supplier2._id);
        console.log("Proveedor borrado:\n", deletedSupplier);

        const finalSuppliers = await SupplierService.getAllSuppliers();
        console.log("Lista de proveedores:");
        console.table(finalSuppliers.map(supplier => ({ id: supplier._id, name: supplier.name, cif: supplier.cif })));

    } catch (err) {
        console.error('❌ Error:', err);
    } finally {
        await mongoose.disconnect();
        console.log('👋 Disconnected');
    }
}

// Ejecutamos la función
runDemo();
