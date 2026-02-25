import { Request, Response, NextFunction } from "express";
import * as productService from "../services/productService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const createProductHandler = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const productData = {
            name: req.body.name,
            sku: req.body.sku,
            quantity: req.body.quantity,
            price: req.body.price,
            category: req.body.category
        };

        //calls create product to get an ID
        const productId: string = await productService.createProduct(productData);

        res.status(HTTP_STATUS.CREATED).json({
            status: "success",
            message: "Product created successfully",
            data: {
                id: productId
            }
        });
    } catch (error: unknown) {
        next(error);
    }
};