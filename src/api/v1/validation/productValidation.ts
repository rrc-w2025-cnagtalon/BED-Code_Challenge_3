import Joi from "joi";

export const createProductSchema = {
    body: Joi.object({
        name: Joi.string().min(2).max(80).required(),

        sku: Joi.string().regex(/^[A-Z]{3}\d{4}$/).required(),

        quantity: Joi.number().integer().min(0).required(),

        price: Joi.number().positive().precision(2).required(),

        category: Joi.string().valid(
            'electronics', 
            'clothing', 
            'food', 
            'tools', 
            'other'
        ).required()
    })
};