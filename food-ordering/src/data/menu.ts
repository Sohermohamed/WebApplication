import type { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  {
    id: 1, emoji: '🍔', nameEn: 'Wagyu Smash Burger', nameAr: 'برجر واغيو',
    descEn: 'Double smashed wagyu patty with secret sauce', descAr: 'باتي واغيو مضغوطة مزدوجة بصلصة سرية',
    price: 12.99, category: 'Burgers', rating: 4.9, time: '18', calories: 780,
    tag: "Chef's Pick", tagColor: 'bg-amber-400 text-amber-900', popular: true,
  },
  {
    id: 2, emoji: '🍕', nameEn: 'Margherita Royale', nameAr: 'بيتزا مارغريتا',
    descEn: 'San Marzano tomatoes, fresh buffalo mozzarella', descAr: 'طماطم سان مارزانو وموزاريلا جاموس طازجة',
    price: 14.99, category: 'Pizza', rating: 4.8, time: '22', calories: 640,
    tag: 'Popular', tagColor: 'bg-rose-500 text-white', popular: true,
  },
  {
    id: 3, emoji: '🍣', nameEn: 'Salmon Sushi Bowl', nameAr: 'بول سوشي السلمون',
    descEn: 'Fresh Atlantic salmon over sushi rice', descAr: 'سلمون أطلسي طازج فوق أرز السوشي',
    price: 16.99, category: 'Asian', rating: 4.8, time: '12', calories: 520,
    tag: 'New', tagColor: 'bg-teal-500 text-white',
  },
  {
    id: 4, emoji: '🍛', nameEn: 'Butter Chicken', nameAr: 'دجاج بالزبدة',
    descEn: 'Creamy tomato sauce with tender chicken', descAr: 'صلصة طماطم كريمية مع دجاج طري',
    price: 13.99, category: 'Asian', rating: 4.7, time: '20', calories: 680,
    tag: 'Spicy', tagColor: 'bg-red-500 text-white',
  },
  {
    id: 5, emoji: '🥗', nameEn: 'Caesar Supreme', nameAr: 'سلطة قيصر',
    descEn: 'Romaine hearts, aged parmesan, house dressing', descAr: 'خس روماني وبارميزان مع صلصة البيت',
    price: 10.99, category: 'Salads', rating: 4.5, time: '8', calories: 310,
    tag: 'Healthy', tagColor: 'bg-green-500 text-white',
  },
  {
    id: 6, emoji: '🍝', nameEn: 'Truffle Carbonara', nameAr: 'كاربونارا بالكمأ',
    descEn: 'Pasta with black truffle and crispy pancetta', descAr: 'باستا بالكمأ الأسود والبانشيتا المقرمشة',
    price: 17.99, category: 'Pasta', rating: 4.9, time: '20', calories: 720,
    tag: "Chef's Pick", tagColor: 'bg-amber-400 text-amber-900', popular: true,
  },
  {
    id: 7, emoji: '🌮', nameEn: 'Street Tacos Trio', nameAr: 'تاكو الشارع',
    descEn: 'Three tacos with grilled carne asada', descAr: 'ثلاثة تاكو مع لحم مشوي',
    price: 11.99, category: 'Mexican', rating: 4.6, time: '15', calories: 560,
    tag: 'Popular', tagColor: 'bg-rose-500 text-white',
  },
  {
    id: 8, emoji: '🍱', nameEn: 'Bento Box Deluxe', nameAr: 'صندوق بينتو',
    descEn: 'Assorted Japanese bites with miso soup', descAr: 'تشكيلة يابانية مع حساء ميسو',
    price: 18.99, category: 'Asian', rating: 4.7, time: '15', calories: 490,
  },
  {
    id: 9, emoji: '🥩', nameEn: 'Ribeye Steak', nameAr: 'ستيك ريب آي',
    descEn: 'USDA prime, cooked to your preference', descAr: 'لحم بقري ممتاز حسب طلبك',
    price: 28.99, category: 'Grills', rating: 4.9, time: '25', calories: 850,
    tag: 'Premium', tagColor: 'bg-stone-800 text-white',
  },
  {
    id: 10, emoji: '🍜', nameEn: 'Tonkotsu Ramen', nameAr: 'رامن تونكوتسو',
    descEn: 'Rich pork bone broth, chashu pork belly', descAr: 'مرق عظام لحم خنزير غني مع شاشو',
    price: 13.99, category: 'Asian', rating: 4.8, time: '18', calories: 720,
    popular: true,
  },
  {
    id: 11, emoji: '🍟', nameEn: 'Truffle Fries', nameAr: 'بطاطس بالكمأ',
    descEn: 'Crispy fries tossed in truffle oil', descAr: 'بطاطس مقرمشة بزيت الكمأ',
    price: 7.99, category: 'Sides', rating: 4.7, time: '10', calories: 380,
  },
  {
    id: 12, emoji: '🍮', nameEn: 'Tiramisu Cloud', nameAr: 'تيراميسو سحابي',
    descEn: 'Airy mascarpone with espresso layers', descAr: 'ماسكاربوني خفيف مع طبقات الإسبريسو',
    price: 8.99, category: 'Desserts', rating: 4.9, time: '5', calories: 420,
    tag: 'Sweet', tagColor: 'bg-purple-500 text-white',
  },
];

export const categories = ['Burgers', 'Pizza', 'Asian', 'Salads', 'Pasta', 'Mexican', 'Grills', 'Sides', 'Desserts'];

export const mockOrders = [
  { id: '#ORD-001', customer: 'Ahmed Hassan', items: 3, total: 42.50, status: 'delivered', date: '2025-05-10', paymentMethod: 'online' },
  { id: '#ORD-002', customer: 'Sara Mohamed', items: 2, total: 27.98, status: 'on_the_way', date: '2025-05-10', paymentMethod: 'cash' },
  { id: '#ORD-003', customer: 'Omar Ali', items: 5, total: 68.95, status: 'preparing', date: '2025-05-11', paymentMethod: 'online' },
  { id: '#ORD-004', customer: 'Fatma Ibrahim', items: 1, total: 16.99, status: 'pending', date: '2025-05-11', paymentMethod: 'cash' },
  { id: '#ORD-005', customer: 'Khaled Nasser', items: 4, total: 55.96, status: 'delivered', date: '2025-05-09', paymentMethod: 'online' },
  { id: '#ORD-006', customer: 'Nour Said', items: 2, total: 31.98, status: 'delivered', date: '2025-05-09', paymentMethod: 'cash' },
];
