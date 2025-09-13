import { Product, ProductFilters } from '../../../store/slices/productSlice';

// Mock product data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Summer Floral Dress',
    description: 'Beautiful floral print dress perfect for summer occasions. Made from lightweight, breathable fabric.',
    price: 89.99,
    originalPrice: 129.99,
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop'
    ],
    category: 'Dresses',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Pink', 'Blue', 'White'],
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'Classic White Sneakers',
    description: 'Comfortable white sneakers that go with everything. Perfect for daily wear.',
    price: 79.99,
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=500&fit=crop'
    ],
    category: 'Shoes',
    sizes: ['6', '7', '8', '9', '10', '11'],
    colors: ['White', 'Black'],
    rating: 4.2,
    reviewCount: 89,
    inStock: true,
    featured: true
  },
  {
    id: '3',
    name: 'Denim Jacket',
    description: 'Vintage-style denim jacket with a comfortable fit. A wardrobe essential.',
    price: 119.99,
    originalPrice: 159.99,
    images: [
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop'
    ],
    category: 'Jackets',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Light Blue', 'Dark Blue'],
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    featured: false
  },
  {
    id: '4',
    name: 'Silk Blouse',
    description: 'Elegant silk blouse perfect for professional settings or special occasions.',
    price: 149.99,
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop'
    ],
    category: 'Tops',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Navy'],
    rating: 4.3,
    reviewCount: 67,
    inStock: true,
    featured: true
  },
  {
    id: '5',
    name: 'Casual T-Shirt',
    description: 'Comfortable cotton t-shirt for everyday wear. Available in multiple colors.',
    price: 29.99,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop'
    ],
    category: 'Tops',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Gray', 'Navy', 'Red'],
    rating: 4.1,
    reviewCount: 234,
    inStock: true,
    featured: false
  },
  {
    id: '6',
    name: 'High Waist Jeans',
    description: 'Stylish high-waist jeans with a flattering fit. Made from premium denim.',
    price: 89.99,
    originalPrice: 119.99,
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop'
    ],
    category: 'Jeans',
    sizes: ['24', '26', '28', '30', '32', '34'],
    colors: ['Dark Blue', 'Light Blue', 'Black'],
    rating: 4.6,
    reviewCount: 189,
    inStock: true,
    featured: true
  }
];

const categories = ['Dresses', 'Tops', 'Jeans', 'Shoes', 'Jackets', 'Accessories'];

class ProductService {
  async getProducts(filters?: ProductFilters, search?: string): Promise<Product[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    let filteredProducts = [...mockProducts];
    
    // Apply search filter
    if (search && search.trim()) {
      const searchLower = search.toLowerCase();
      filteredProducts = filteredProducts.filter(product =>
        product.name.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower)
      );
    }
    
    // Apply filters
    if (filters) {
      if (filters.category) {
        filteredProducts = filteredProducts.filter(product =>
          product.category === filters.category
        );
      }
      
      if (filters.minPrice !== undefined) {
        filteredProducts = filteredProducts.filter(product =>
          product.price >= filters.minPrice!
        );
      }
      
      if (filters.maxPrice !== undefined) {
        filteredProducts = filteredProducts.filter(product =>
          product.price <= filters.maxPrice!
        );
      }
      
      if (filters.sizes && filters.sizes.length > 0) {
        filteredProducts = filteredProducts.filter(product =>
          filters.sizes!.some(size => product.sizes.includes(size))
        );
      }
      
      if (filters.colors && filters.colors.length > 0) {
        filteredProducts = filteredProducts.filter(product =>
          filters.colors!.some(color => product.colors.includes(color))
        );
      }
      
      if (filters.rating !== undefined) {
        filteredProducts = filteredProducts.filter(product =>
          product.rating >= filters.rating!
        );
      }
    }
    
    return filteredProducts;
  }

  async getFeaturedProducts(): Promise<Product[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return mockProducts.filter(product => product.featured);
  }

  async getProductById(id: string): Promise<Product> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const product = mockProducts.find(p => p.id === id);
    if (!product) {
      throw new Error('Product not found');
    }
    
    return product;
  }

  async getCategories(): Promise<string[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return categories;
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 700));
    
    return mockProducts.filter(product => product.category === category);
  }

  async searchProducts(query: string): Promise<Product[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600));
    
    if (!query.trim()) return [];
    
    const searchLower = query.toLowerCase();
    return mockProducts.filter(product =>
      product.name.toLowerCase().includes(searchLower) ||
      product.description.toLowerCase().includes(searchLower) ||
      product.category.toLowerCase().includes(searchLower)
    );
  }
}

export const productService = new ProductService();