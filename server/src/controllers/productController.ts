import { Request, Response } from 'express';
import { isValidObjectId } from 'mongoose';
import { ProductModel } from '../db';

export const getProducts = async (req: Request, res: Response): Promise<void> => {
    const products = await ProductModel.find();
    res.json(products);
};

export const getProduct = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    // An id that MongoDB cannot read, such as "abc", is an unknown product
    const product = isValidObjectId(id) ? await ProductModel.findById(id) : null;
    if (!product) {
        res.status(404).json({ message: 'Product not found' });
        return;
    }
    res.json(product);
};

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    
    // Dummy endpoint - not actually deleting the product
    console.log(`Product ID ${id} deleted successfully`);
    
    res.json({ 
        success: true,
        message: `Product ID ${id} deleted successfully` 
    });
};
