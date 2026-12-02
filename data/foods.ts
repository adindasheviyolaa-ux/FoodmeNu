export type Food = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
};

export const foods: Food[] = [
  {
    id: '1',
    name: 'Nasi Goreng',
    category: 'Makanan Utama',
    price: 18000,
    description: 'Nasi goreng spesial dengan telur, ayam, dan bumbu pilihan.',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600',
  },
  {
    id: '2',
    name: 'Mie Goreng',
    category: 'Makanan Utama',
    price: 15000,
    description: 'Mie goreng dengan sayuran segar dan bumbu khas.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600',
  },
  {
    id: '3',
    name: 'Ayam Geprek',
    category: 'Makanan Utama',
    price: 20000,
    description: 'Ayam crispy dengan sambal geprek pedas dan nasi hangat.',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600',
  },
  {
    id: '4',
    name: 'Burger',
    category: 'Snack',
    price: 22000,
    description: 'Burger dengan daging, sayuran, keju, dan saus spesial.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
  },
  {
    id: '5',
    name: 'Kentang Goreng',
    category: 'Snack',
    price: 12000,
    description: 'Kentang goreng renyah dengan taburan bumbu.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600',
  },
  {
    id: '6',
    name: 'Pizza',
    category: 'Makanan Utama',
    price: 35000,
    description: 'Pizza dengan topping keju dan saus tomat.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
  },
  {
    id: '7',
    name: 'Es Teh',
    category: 'Minuman',
    price: 5000,
    description: 'Minuman teh manis dengan es yang menyegarkan.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600',
  },
  {
    id: '8',
    name: 'Jus Jeruk',
    category: 'Minuman',
    price: 10000,
    description: 'Jus jeruk segar yang dibuat dari buah pilihan.',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600',
  },
  {
    id: '9',
    name: 'Donat',
    category: 'Snack',
    price: 8000,
    description: 'Donat lembut dengan topping cokelat manis.',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600',
  },
  {
    id: '10',
    name: 'Kopi Susu',
    category: 'Minuman',
    price: 15000,
    description: 'Perpaduan kopi dan susu dengan rasa yang nikmat.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600',
  },
];

export const formatRupiah = (price: number) => {
  return 'Rp' + price.toLocaleString('id-ID');
};