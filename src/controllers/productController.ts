import { Request, Response } from "express";
import { Product } from "../models/Product";

const products: Product[] = [
    {id: 1, product_name: "Basketball", price: 20.50},
    {id: 2, product_name: "Football", price: 15.00},
    {id: 3, product_name: "Tennis_ball", price: 5.60},
    {id: 4, product_name: "Golf_ball", price: 5.00}
];

// ... (as funções getAllProducts e getProductById continuam aqui) ...
export const getAllProducts = (req: Request, res: Response): void => {
    res.json(products);
};

export const getProductById = (req: Request, res: Response): void => {
    const { id } = req.params;
    const productId = parseInt(id, 10);
    const product = products.find(p => p.id === productId);

    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: "Produto não encontrado 😢" });
    }
};
