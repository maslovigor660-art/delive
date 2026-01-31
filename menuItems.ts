import { MenuItem } from '@/types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: { ru: 'Пицца Пепперони', en: 'Pepperoni Pizza' },
    description: { 
      ru: 'Ароматная пицца с острой колбасой пепперони, моцареллой и томатным соусом на тонком тесте', 
      en: 'Aromatic pizza with spicy pepperoni sausage, mozzarella and tomato sauce on thin crust' 
    },
    price: 699,
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
    isPopular: true,
    ingredients: { 
      ru: 'Тесто для пиццы, томатный соус, моцарелла, пепперони, орегано, оливковое масло', 
      en: 'Pizza dough, tomato sauce, mozzarella, pepperoni, oregano, olive oil' 
    },
    calories: 850,
    weight: 550,
  },
  {
    id: 2,
    name: { ru: 'Бургер Вагю', en: 'Wagyu Burger' },
    description: { 
      ru: 'Премиальный бургер с мраморной говядиной вагю, трюфельным соусом и карамелизированным луком', 
      en: 'Premium burger with marbled Wagyu beef, truffle sauce and caramelized onions' 
    },
    price: 899,
    category: 'burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    isPopular: true,
    ingredients: { 
      ru: 'Бриошь, котлета из говядины вагю, трюфельный соус, карамелизированный лук, руккола, пармезан', 
      en: 'Brioche bun, Wagyu beef patty, truffle sauce, caramelized onions, arugula, parmesan' 
    },
    calories: 720,
    weight: 380,
  },
  {
    id: 3,
    name: { ru: 'Суши Филадельфия Премиум', en: 'Premium Philadelphia Sushi' },
    description: { 
      ru: 'Классические роллы с нежным лососем, сливочным сыром и свежим авокадо', 
      en: 'Classic rolls with tender salmon, cream cheese and fresh avocado' 
    },
    price: 649,
    category: 'sushi',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop',
    isPopular: true,
    ingredients: { 
      ru: 'Рис для суши, нори, свежий лосось, сливочный сыр, авокадо, огурец, кунжут', 
      en: 'Sushi rice, nori, fresh salmon, cream cheese, avocado, cucumber, sesame' 
    },
    calories: 320,
    weight: 240,
  },
  {
    id: 4,
    name: { ru: 'Паста Карбонара', en: 'Carbonara Pasta' },
    description: { 
      ru: 'Итальянская классика со спагетти, хрустящим беконом, яйцом и сыром пармезан', 
      en: 'Italian classic with spaghetti, crispy bacon, egg and parmesan cheese' 
    },
    price: 549,
    category: 'pasta',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop',
    ingredients: { 
      ru: 'Спагетти, бекон гуанчиале, яйцо куриное, сыр пармезан, черный перец, сливки', 
      en: 'Spaghetti, guanciale bacon, chicken egg, parmesan cheese, black pepper, cream' 
    },
    calories: 680,
    weight: 350,
  },
  {
    id: 5,
    name: { ru: 'Стейк Рибай', en: 'Ribeye Steak' },
    description: { 
      ru: 'Сочный мраморный стейк из говядины с розмарином и чесноком, подается с овощами гриль', 
      en: 'Juicy marbled beef steak with rosemary and garlic, served with grilled vegetables' 
    },
    price: 1599,
    category: 'meat',
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop',
    isPopular: true,
    ingredients: { 
      ru: 'Говядина рибай, розмарин, чеснок, сливочное масло, специи, овощи гриль', 
      en: 'Ribeye beef, rosemary, garlic, butter, spices, grilled vegetables' 
    },
    calories: 580,
    weight: 320,
  },
  {
    id: 6,
    name: { ru: 'Поке Боул с Тунцом', en: 'Tuna Poke Bowl' },
    description: { 
      ru: 'Гавайский салат с свежим тунцом, авокадо, манго и рисом с кунжутной заправкой', 
      en: 'Hawaiian salad with fresh tuna, avocado, mango and rice with sesame dressing' 
    },
    price: 749,
    category: 'salad',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
    ingredients: { 
      ru: 'Рис басмати, свежий тунец, авокадо, манго, огурец, водоросли нори, кунжутный соус', 
      en: 'Basmati rice, fresh tuna, avocado, mango, cucumber, nori seaweed, sesame sauce' 
    },
    calories: 420,
    weight: 400,
  },
  {
    id: 7,
    name: { ru: 'Том Ям с Креветками', en: 'Tom Yum with Shrimp' },
    description: { 
      ru: 'Острый тайский суп с креветками, кокосовым молоком и лемонграссом', 
      en: 'Spicy Thai soup with shrimp, coconut milk and lemongrass' 
    },
    price: 599,
    category: 'soup',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
    ingredients: { 
      ru: 'Креветки тигровые, кокосовое молоко, лемонграсс, галангал, лайм, грибы вешенки, чили', 
      en: 'Tiger shrimp, coconut milk, lemongrass, galangal, lime, oyster mushrooms, chili' 
    },
    calories: 280,
    weight: 380,
  },
  {
    id: 8,
    name: { ru: 'Тако с Карнитас', en: 'Carnitas Tacos' },
    description: { 
      ru: 'Мексиканские тако с тушеной свининой, сальсой и свежей кинзой', 
      en: 'Mexican tacos with stewed pork, salsa and fresh cilantro' 
    },
    price: 479,
    category: 'fast-food',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
    ingredients: { 
      ru: 'Тортилья кукурузная, свинина карнитас, лук красный, кинза, сальса верде, лайм, авокадо', 
      en: 'Corn tortilla, carnitas pork, red onion, cilantro, salsa verde, lime, avocado' 
    },
    calories: 450,
    weight: 280,
  },
  {
    id: 9,
    name: { ru: 'Рамен с Угрем', en: 'Eel Ramen' },
    description: { 
      ru: 'Японский суп-лапша с копченым угрем, яйцом пашот и водорослями нори', 
      en: 'Japanese noodle soup with smoked eel, poached egg and nori seaweed' 
    },
    price: 699,
    category: 'soup',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
    ingredients: { 
      ru: 'Бульон тонкotsu, лапша рамен, копченый угорь, яйцо пашот, водоросли нори, зеленый лук, кунжут', 
      en: 'Tonkotsu broth, ramen noodles, smoked eel, poached egg, nori seaweed, green onion, sesame' 
    },
    calories: 520,
    weight: 450,
  },
  {
    id: 10,
    name: { ru: 'Тирамису Классическое', en: 'Classic Tiramisu' },
    description: { 
      ru: 'Итальянский десерт с маскарпоне, кофе эспрессо и какао', 
      en: 'Italian dessert with mascarpone, espresso coffee and cocoa' 
    },
    price: 399,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
    isPopular: true,
    ingredients: { 
      ru: 'Сыр маскарпоне, печенье савоярди, кофе эспрессо, яйца, сахар, какао-порошок, ликер амаретто', 
      en: 'Mascarpone cheese, savoiardi cookies, espresso coffee, eggs, sugar, cocoa powder, amaretto liqueur' 
    },
    calories: 380,
    weight: 180,
  },
];
