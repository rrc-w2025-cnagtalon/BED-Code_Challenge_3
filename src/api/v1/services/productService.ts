import { createDocument } from "../repositories/firestoreRepository"; 
import { Product } from "../models/productModel"; 

const PRODUCTS_COLLECTION = "products"; 

export const createProduct = async (productData: Partial<Product>): Promise<string> => {
    try {
        // make created at, and updated at time stamps
        const createdAt: Date = new Date();
        const updatedAt: Date = createdAt; 

        const product: Partial<Product> = {
            name: productData.name,
            sku: productData.sku,
            quantity: productData.quantity,
            price: productData.price,
            category: productData.category,
            createdAt: createdAt,
            updatedAt: updatedAt,
        };

        return await createDocument(PRODUCTS_COLLECTION, product);
    } catch (error: unknown) {
        throw new Error(`Failed to create product`); 
    }
};