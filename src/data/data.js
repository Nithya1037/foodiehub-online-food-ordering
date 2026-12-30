// All restaurant data here is SAMPLE data for a college project.
export const img = (tag, n = 1) => `https://loremflickr.com/600/400/${tag}?lock=${n}`;

export const categories = [
  ['Dosa', 'dosa'], ['Biryani', 'biryani'], ['Pizza', 'pizza'],
  ['Burger', 'burger'], ['Dessert', 'dessert'],
];

// [name, price, veg, category, image tag, description]
const menus = {
  'South Indian': [
    ['Masala Dosa', 80, true, 'Dosa', 'dosa', 'Crispy dosa with potato masala'],
    ['Idli Vada', 60, true, 'Tiffin', 'idli', 'Soft idlis and a crunchy vada'],
    ['South Indian Meals', 140, true, 'Meals', 'thali', 'Rice, sambar, rasam and sides'],
    ['Gulab Jamun', 60, true, 'Dessert', 'dessert', 'Two warm jamuns in syrup'],
  ],
  Biryani: [
    ['Chicken Biryani', 220, false, 'Biryani', 'biryani', 'Seeraga samba rice with chicken'],
    ['Mutton Biryani', 320, false, 'Biryani', 'mutton', 'Slow cooked tender mutton'],
    ['Veg Biryani', 160, true, 'Biryani', 'pulao', 'Fragrant rice with vegetables'],
    ['Chicken 65', 180, false, 'Starters', 'friedchicken', 'Spicy deep fried chicken'],
  ],
  'Fast Food': [
    ['Margherita Pizza', 199, true, 'Pizza', 'pizza', 'Tomato, mozzarella and basil'],
    ['Chicken Burger', 149, false, 'Burger', 'burger', 'Crispy chicken and mayo'],
    ['Veg Burger', 109, true, 'Burger', 'hamburger', 'Vegetable patty with cheese'],
    ['Chocolate Brownie', 99, true, 'Dessert', 'brownie', 'Rich and fudgy'],
  ],
};

// three localities for each city
export const cities = {
  Erode: ['Perundurai Road', 'Brough Road', 'Surampatti'],
  Karur: ['Kovai Road', 'Thanthonimalai', 'Vengamedu'],
  Coimbatore: ['RS Puram', 'Gandhipuram', 'Peelamedu'],
  Tiruppur: ['Avinashi Road', 'Kumaran Road', 'Palladam Road'],
  Salem: ['Fairlands', 'Hasthampatti', 'Suramangalam'],
  Namakkal: ['Salem Road', 'Mohanur Road', 'Trichy Road'],
  Chennai: ['T Nagar', 'Anna Nagar', 'Velachery'],
  Madurai: ['Anna Nagar', 'KK Nagar', 'Simmakkal'],
};

const types = [
  ['Tiffin House', 'South Indian', 'southindianfood'],
  ['Biryani Palace', 'Biryani', 'biryani'],
  ['Food Court', 'Fast Food', 'restaurant'],
];

export const restaurants = Object.entries(cities).flatMap(([city, areas], c) =>
  types.map(([suffix, cuisine, tag], t) => {
    const id = c * 10 + t + 1;
    const name = `${city} ${suffix}`;
    return {
      id, name, city, cuisine,
      area: areas[t],
      address: `${12 + id}, ${areas[t]}, ${city}`,
      rating: (4 + ((c + t) % 8) / 10).toFixed(1),
      time: 25 + ((c + t * 2) % 5) * 5,
      image: img(tag, id),
      menu: menus[cuisine].map(([n, price, veg, category, itemTag, desc], i) => ({
        id: id * 100 + i, name: n, price, veg, category, desc,
        rating: (4.1 + ((id + i) % 8) / 10).toFixed(1),
        image: img(itemTag, i + 1),
        restaurantId: id, restaurant: name,
      })),
    };
  })
);
