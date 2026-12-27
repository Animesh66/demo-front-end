import { Router } from 'express';
import { register, login } from './controllers/authController';
import { getProducts, getProduct, deleteProduct } from './controllers/productController';
import { placeOrder, getOrders, cancelOrder, updateOrderStatus } from './controllers/orderController';
import { authenticate } from './middleware/authMiddleware';
import { asyncHandler } from './middleware/errorMiddleware';

const router = Router();

// Auth
router.post('/auth/register', asyncHandler(register));
router.post('/auth/login', asyncHandler(login));

// Products
router.get('/products', asyncHandler(getProducts));
router.get('/products/:id', asyncHandler(getProduct));
router.delete('/products/:id', asyncHandler(deleteProduct));

// Orders (Protected - require authentication)
router.post('/orders', authenticate, asyncHandler(placeOrder));
router.get('/orders', authenticate, asyncHandler(getOrders));
router.patch('/orders/:orderId/cancel', authenticate, asyncHandler(cancelOrder));
router.patch('/orders/:orderId/status', authenticate, asyncHandler(updateOrderStatus));

export default router;
