import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

type MenuCategory = 'starters' | 'mains' | 'desserts';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}

export function Menu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('mains');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const menuData: Record<MenuCategory, MenuItem[]> = {
    starters: [
      {
        name: 'Truffle Risotto',
        description: 'Creamy arborio rice with black truffle and parmesan',
        price: '$24',
        image: 'https://images.unsplash.com/photo-1590060846796-0418842f3908?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGNhcmJvbmFyYSUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzc0NjkxMTI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      },
      {
        name: 'Tuna Tartare',
        description: 'Fresh tuna with avocado, sesame, and citrus vinaigrette',
        price: '$28',
        image: 'https://images.unsplash.com/photo-1607384070812-0965d8827f6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHBsYXR0ZXIlMjBhcnRpc3RpY3xlbnwxfHx8fDE3NzQ2OTExMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      },
    ],
    mains: [
      {
        name: 'Wagyu Beef Steak',
        description: 'Premium wagyu beef with roasted vegetables and red wine jus',
        price: '$68',
        image: 'https://images.unsplash.com/photo-1676300185292-e23bb3db50fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc3RlYWslMjBkaW5uZXIlMjBwbGF0ZXxlbnwxfHx8fDE3NzQ2MDg2Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      },
      {
        name: 'Mediterranean Sea Bass',
        description: 'Pan-seared sea bass with saffron sauce and seasonal vegetables',
        price: '$54',
        image: 'https://images.unsplash.com/photo-1607384070812-0965d8827f6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHBsYXR0ZXIlMjBhcnRpc3RpY3xlbnwxfHx8fDE3NzQ2OTExMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      },
      {
        name: 'Lobster Linguine',
        description: 'Fresh lobster with garlic, white wine, and cherry tomatoes',
        price: '$58',
        image: 'https://images.unsplash.com/photo-1590060846796-0418842f3908?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGNhcmJvbmFyYSUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzc0NjkxMTI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      },
    ],
    desserts: [
      {
        name: 'Chocolate Fondant',
        description: 'Warm chocolate cake with molten center and vanilla ice cream',
        price: '$16',
        image: 'https://images.unsplash.com/photo-1737700088028-fae0666feb83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBkZXNzZXJ0JTIwZWxlZ2FudHxlbnwxfHx8fDE3NzQ2OTExMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      },
      {
        name: 'Crème Brûlée',
        description: 'Classic French custard with caramelized sugar crust',
        price: '$14',
        image: 'https://images.unsplash.com/photo-1737700088028-fae0666feb83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBkZXNzZXJ0JTIwZWxlZ2FudHxlbnwxfHx8fDE3NzQ2OTExMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      },
    ],
  };

  const categories = [
    { id: 'starters' as MenuCategory, label: 'Starters' },
    { id: 'mains' as MenuCategory, label: 'Main Course' },
    { id: 'desserts' as MenuCategory, label: 'Desserts' },
  ];

  return (
    <section id="menu" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Our Menu
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Discover our carefully curated selection of dishes, crafted with passion
            and presented with artistry.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-amber-500 text-black'
                  : 'bg-zinc-900 text-white hover:bg-zinc-800'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </div>

        {/* Menu Items */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {menuData[activeCategory].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900 rounded-lg overflow-hidden group hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl text-white">{item.name}</h3>
                  <span className="text-amber-500">{item.price}</span>
                </div>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
