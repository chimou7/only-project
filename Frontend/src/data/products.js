// src/data/products.js - Update with complete product details
const products = [
  {
    id: 1,
    name: 'Elegant Pink Dress',
    price: 189.99,
    category: 'dresses',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&h=1000&fit=crop',
    description: 'Beautiful pink evening dress perfect for special occasions. Made from premium satin fabric with lace detailing.',
    fullDescription: 'This elegant pink dress is perfect for evening events, parties, and special occasions. Made from high-quality satin fabric that drapes beautifully, with delicate lace detailing on the sleeves and neckline. Features a flattering A-line silhouette that suits all body types. The dress includes a hidden side zipper and comes with a matching belt to accentuate your waist.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Pink', 'Rose Gold', 'Blush'],
    availableSizes: ['S', 'M', 'L'],
    material: 'Premium Satin & Lace',
    care: 'Dry clean only',
    shipping: 'Free shipping on orders above 300 TND',
    rating: 4.8,
    reviews: 128,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&h=1000&fit=crop'
    ]
  },
  {
    id: 2,
    name: 'Casual Summer Top',
    price: 79.99,
    category: 'tops',
    image: 'https://images-na.ssl-images-amazon.com/images/I/41ovLShH5wL._UL500_.jpg',
    description: 'Comfortable cotton top for everyday wear',
    fullDescription: 'Perfect for summer days, this casual cotton top is made from 100% organic cotton for ultimate comfort. Features a relaxed fit, crew neckline, and short sleeves. Easy to style with jeans, skirts, or shorts. Breathable fabric keeps you cool all day long.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['White', 'Beige', 'Sky Blue', 'Mint'],
    availableSizes: ['XS', 'S', 'M', 'L'],
    material: '100% Organic Cotton',
    care: 'Machine wash cold',
    shipping: 'Standard shipping 10 TND',
    rating: 4.5,
    reviews: 89,
    inStock: true,
    images: [
      'https://images-na.ssl-images-amazon.com/images/I/41ovLShH5wL._UL500_.jpg',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=1000&fit=crop'
    ]
  },
  {
    id: 3,
    name: 'Designer Handbag',
    price: 299.99,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=1000&fit=crop',
    description: 'Premium leather handbag with gold accents',
    fullDescription: 'Elevate your style with this designer handbag made from genuine leather. Features gold-plated hardware, multiple compartments for organization, and an adjustable shoulder strap. Perfect for both day and night occasions.',
    sizes: ['One Size'],
    colors: ['Black', 'Brown', 'Navy'],
    availableSizes: ['One Size'],
    material: 'Genuine Leather',
    care: 'Wipe clean with damp cloth',
    shipping: 'Free shipping',
    rating: 4.9,
    reviews: 256,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=1000&fit=crop'
    ]
  },
  {
    id: 4,
    name: 'Comfortable Jeans',
    price: 129.99,
    category: 'bottoms',
    image: 'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'High-quality denim jeans with perfect fit',
    fullDescription: 'These comfortable jeans are made from premium stretch denim that provides the perfect fit and all-day comfort. Features a mid-rise waist, straight leg design, and five-pocket styling. Suitable for both casual and smart-casual occasions.',
    sizes: ['36', '38', '40', '42'],
    colors: ['Blue', 'Black', 'Light Wash'],
    availableSizes: ['36', '38', '40'],
    material: '98% Cotton, 2% Elastane',
    care: 'Machine wash inside out',
    shipping: 'Standard shipping 10 TND',
    rating: 4.7,
    reviews: 167,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]
  },
  {
    id: 5,
    name: 'Silk Evening Gown',
    price: 349.99,
    category: 'dresses',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=1000&fit=crop',
    description: 'Luxurious silk gown for formal events',
    fullDescription: 'Make a statement at any formal event with this luxurious silk evening gown. Features a floor-length design, delicate spaghetti straps, and a subtle slit. The silk fabric drapes elegantly and feels incredible against the skin.',
    sizes: ['S', 'M', 'L'],
    colors: ['Navy', 'Black', 'Burgundy'],
    availableSizes: ['S', 'M', 'L'],
    material: '100% Pure Silk',
    care: 'Dry clean only',
    shipping: 'Free express shipping',
    rating: 4.9,
    reviews: 94,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=1000&fit=crop'
    ]
  },
  {
    id: 6,
    name: 'Casual T-Shirt',
    price: 49.99,
    category: 'tops',
    image: 'https://plus.unsplash.com/premium_photo-1718913936342-eaafff98834b?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dCUyMHNoaXJ0fGVufDB8fDB8fHww',
    description: 'Basic cotton t-shirt for daily wear',
    fullDescription: 'A wardrobe essential, this casual t-shirt is made from soft, breathable cotton. Features a classic fit, crew neckline, and comfortable fabric that gets softer with every wash. Perfect for layering or wearing on its own.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Gray', 'White', 'Black', 'Navy'],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    material: '100% Cotton',
    care: 'Machine wash',
    shipping: 'Standard shipping 10 TND',
    rating: 4.4,
    reviews: 203,
    inStock: true,
    images: [
      'https://plus.unsplash.com/premium_photo-1718913936342-eaafff98834b?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dCUyMHNoaXJ0fGVufDB8fDB8fHww'
    ]
  }
];

export const categories = ['All', 'Dresses', 'Tops', 'Bottoms', 'Accessories'];

export default products;