import Product from "../models/Product.mjs";

/**
 * Get all products in the database paginated.
 */
export const getAllProducts = async (req, res) => {
    try {
        const page = parseInt(req.query.page);// Get page number, default to 1
        const limit = parseInt(req.query.limit); // Get limit per page, default to 10

        let products;

        if (page && limit) {
            const skip = (page - 1) * limit; // Calculate documents to skip

            products = await Product.find({})
                .skip(skip)
                .limit(limit);
        } else {
            products = await Product.find({});
        }

        const totalProducts = await Product.countDocuments(); // Get total count of products

        res.json({
            products,
            currentPage: page || 1,
            totalPages: limit ? Math.ceil(totalProducts / limit) : 1,
            totalProducts
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving products' });
    }
}

/**
 * Create a new product.
 */
export const createProduct = async (req, res) => {
    const { name, desc, price, stock, category, brand, colors, size } = req.body;

    try {
        const newProduct = new Product({ name, desc, price, stock, category, brand, colors, size });
        const result = await newProduct.save();
        res.status(201).json({ message: 'Product Added Successfully', product: result });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating product' });
    }
}

/**
 * Get a product by its ID.
 */
export const getProductById = async (req, res) => {
    const productId = req.params.id;
    try {
        const product = await Product.findOne({ _id: productId });
        res.json(product);
    } catch (error) {
        res.status(404).json({ message: 'Product not found' });
    }

}

/**
 * Update a product.
 */
export const updateProduct = async (req, res) => {
    const productId = req.params.id;
    const updates = req.body;
    
    const allowedFields = ['name', 'price', 'desc', 'stock', 'brand', 'category', 'size', 'colors', 'externalLink'];
    const updateKeys = Object.keys(updates);
    const hasInvalidField = updateKeys.some(key => !allowedFields.includes(key));
    
    if (hasInvalidField) {
        return res.status(400).json({ message: 'Invalid fields in update request' });
    }

    try {
        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({ message: 'Invalid product ID format' });
        }
        
        const result = await Product.updateOne({ _id: productId }, { $set: updates });
        if (result.modifiedCount === 0) {
            return res.status(404).json({ message: 'Product not found or no changes made' });
        }
        res.json({ message: 'Product updated', result: result });
    } catch (error) {
        res.status(500).json({ message: 'Error updating product' });
    }
}

/**
 * Delete a product.
 */
export const deleteProduct = async (req, res) => {

    const productId = req.params.id;
    try {
        // Delete product from database
        const result = await Product.deleteOne({ _id: productId });
        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ message: 'Product deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error deleting product' });
    }

}

/**
 * Decrease Product Stock
 * @params Array of Object => [{id, quantity}]
 */

export const decreaseProductStock = async (req, res) => {
    try {
        const productsToUpdate = req.body.products;
        
        if (!productsToUpdate || !Array.isArray(productsToUpdate)) {
            return res.status(400).json({ success: false, message: 'Invalid products data' });
        }
        
        const productIds = productsToUpdate.map(p => p.id);
        const products = await Product.find({ _id: { $in: productIds } });
        
        if (products.length !== productIds.length) {
            return res.status(400).json({ success: false, message: 'One or more products not found' });
        }
        
        const bulkOps = productsToUpdate.map(item => {
            const product = products.find(p => p._id.toString() === item.id);
            if (!product) return null;
            
            if (product.stock < item.quantity) {
                throw new Error(`Insufficient stock for product: ${product.name}`);
            }
            
            return {
                updateOne: {
                    filter: { _id: item.id },
                    update: { $inc: { stock: -item.quantity } },
                }
            };
        }).filter(op => op !== null);
        
        await Product.bulkWrite(bulkOps);

        return res.json({ success: true, message: 'Stock updated successfully' });
    } catch (error) {
        console.error('Error decreasing product stock:', error);
        return res.status(500).json({ success: false, message: error.message || 'An error occurred while updating stock' });
    }
}

/**
 * Get Products count by brand 
 * @result [{brand: brand-name, count: num of prods}]
 */


export const getProductCountByBrand = async (req, res) => {
    try {
        const result = await Product.aggregate([
            {
                $group: {
                    _id: "$brand",
                    count: { $sum: 1 },
                },
            },
            {
                $project: {
                    _id: 0,
                    brand: "$_id",
                    count: 1,
                },
            },
        ]);

        console.log('result' + result);

        res.status(200).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal server error' });
    }
};


export async function uploadProductImage(req, res, next) {
    const images = req.files.images;
    let productId = req.body.productId;

    console.log(req.files);

    if (!productId) {
        return res.status(400).json({
            error: "Product ID is required",
        });
    }

    try {
        const product = await Product.findOne({ _id: productId });

        if (!product) {
            return res.status(404).json({
                error: "Product not found",
            });
        }

        if (!images || images.length === 0) {
            return res.status(400).json({
                error: "No images provided",
            });
        }

        for (let i = 0; i < images.length; i++) {
            const base64String = images[i].buffer.toString("base64");
            product.images[i] = base64String;
        }
        await product.save();
        return res.status(200).json({ message: "image uploaded successfully" });
    } catch (error) {
        console.error('Upload error:', error);
        return res.status(500).json({ error: "failed to upload" });
    }
}