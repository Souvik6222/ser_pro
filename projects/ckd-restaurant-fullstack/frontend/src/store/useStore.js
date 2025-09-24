import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useStore = create(
  persist(
    (set, get) => ({
      // User state
      user: null,
      isAuthenticated: false,
      
      // Cart state
      cart: [],
      cartTotal: 0,
      cartCount: 0,
      
      // Food items state
      foods: [
        {
          id: 1,
          name: "Tandoori Chicken",
          price: 320,
          originalPrice: 320,
          image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=400&fit=crop&crop=center",
          category: "chicken",
          description: "Tandoori chicken is a dish of roasted chicken marinated in yogurt and generously spiced, giving the meat its trademark red colour. It is named for the cylindrical clay oven in which it is cooked, a tandoor.",
          ingredients: ["Chicken", "Yogurt", "Spices", "Lemon", "Garlic", "Ginger"],
          preparationTime: 30,
          rating: 4.5,
          reviews: 128,
          isVeg: false,
          spiceLevel: "medium",
          calories: 280,
          isFavorite: false,
          discount: 0
        },
        {
          id: 2,
          name: "Chicken Lollipop",
          price: 330,
          originalPrice: 330,
          image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=400&fit=crop&crop=center",
          category: "chicken",
          description: "Chicken lollipop is a popular appetizer made from chicken wings. The meat is pushed to one end of the bone to create a lollipop-like appearance, then marinated and fried until crispy.",
          ingredients: ["Chicken Wings", "Flour", "Spices", "Oil", "Soy Sauce"],
          preparationTime: 25,
          rating: 4.3,
          reviews: 95,
          isVeg: false,
          spiceLevel: "mild",
          calories: 220,
          isFavorite: false,
          discount: 0
        },
        {
          id: 3,
          name: "Paneer Masala",
          price: 200,
          originalPrice: 333,
          image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=400&fit=crop&crop=center",
          category: "vegetarian",
          description: "Paneer masala is a rich and creamy Indian curry made with paneer (cottage cheese) cooked in a spiced tomato-based gravy with onions, garlic, and aromatic spices.",
          ingredients: ["Paneer", "Tomatoes", "Onions", "Cream", "Spices", "Garlic"],
          preparationTime: 20,
          rating: 4.7,
          reviews: 156,
          isVeg: true,
          spiceLevel: "medium",
          calories: 320,
          isFavorite: false,
          discount: 40
        },
        {
          id: 4,
          name: "Pav Bhaji",
          price: 100,
          originalPrice: 100,
          image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=400&fit=crop&crop=center",
          category: "street-food",
          description: "Pav bhaji is a popular Mumbai street food consisting of a thick vegetable curry served with soft bread rolls. The bhaji is made with mixed vegetables and aromatic spices.",
          ingredients: ["Mixed Vegetables", "Pav Bread", "Butter", "Spices", "Onions"],
          preparationTime: 15,
          rating: 4.4,
          reviews: 203,
          isVeg: true,
          spiceLevel: "mild",
          calories: 350,
          isFavorite: false,
          discount: 0
        },
        {
          id: 5,
          name: "Butter Chicken",
          price: 380,
          originalPrice: 380,
          image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&h=400&fit=crop&crop=center",
          category: "chicken",
          description: "Butter chicken is a creamy and mildly spiced Indian curry made with tender chicken pieces in a rich tomato and butter sauce.",
          ingredients: ["Chicken", "Butter", "Cream", "Tomatoes", "Spices", "Cashews"],
          preparationTime: 35,
          rating: 4.8,
          reviews: 245,
          isVeg: false,
          spiceLevel: "mild",
          calories: 420,
          isFavorite: false,
          discount: 0
        },
        {
          id: 6,
          name: "Biryani",
          price: 250,
          originalPrice: 250,
          image: "https://images.unsplash.com/photo-1563379091339-03246963d7d3?w=400&h=400&fit=crop&crop=center",
          category: "rice",
          description: "Aromatic basmati rice cooked with tender meat and fragrant spices, layered and slow-cooked to perfection.",
          ingredients: ["Basmati Rice", "Chicken", "Saffron", "Spices", "Fried Onions"],
          preparationTime: 45,
          rating: 4.6,
          reviews: 189,
          isVeg: false,
          spiceLevel: "medium",
          calories: 450,
          isFavorite: false,
          discount: 0
        }
      ],
      
      // Orders state
      orders: [],
      
      // UI state
      currentPage: 'splash',
      isLoading: false,
      
      // Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      
      logout: () => set({ user: null, isAuthenticated: false, cart: [], cartTotal: 0, cartCount: 0 }),
      
      addToCart: (food, quantity = 1) => {
        const { cart } = get()
        const existingItem = cart.find(item => item.id === food.id)
        
        let newCart
        if (existingItem) {
          newCart = cart.map(item =>
            item.id === food.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        } else {
          newCart = [...cart, { ...food, quantity }]
        }
        
        const newTotal = newCart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        const newCount = newCart.reduce((sum, item) => sum + item.quantity, 0)
        
        set({ cart: newCart, cartTotal: newTotal, cartCount: newCount })
      },
      
      removeFromCart: (foodId) => {
        const { cart } = get()
        const newCart = cart.filter(item => item.id !== foodId)
        const newTotal = newCart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        const newCount = newCart.reduce((sum, item) => sum + item.quantity, 0)
        
        set({ cart: newCart, cartTotal: newTotal, cartCount: newCount })
      },
      
      updateCartQuantity: (foodId, quantity) => {
        const { cart } = get()
        if (quantity <= 0) {
          get().removeFromCart(foodId)
          return
        }
        
        const newCart = cart.map(item =>
          item.id === foodId ? { ...item, quantity } : item
        )
        const newTotal = newCart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        const newCount = newCart.reduce((sum, item) => sum + item.quantity, 0)
        
        set({ cart: newCart, cartTotal: newTotal, cartCount: newCount })
      },
      
      clearCart: () => set({ cart: [], cartTotal: 0, cartCount: 0 }),
      
      toggleFavorite: (foodId) => {
        const { foods } = get()
        const newFoods = foods.map(food =>
          food.id === foodId ? { ...food, isFavorite: !food.isFavorite } : food
        )
        set({ foods: newFoods })
      },
      
      addOrder: (order) => {
        const { orders } = get()
        const newOrder = {
          ...order,
          id: Date.now(),
          createdAt: new Date().toISOString(),
          status: 'pending'
        }
        set({ orders: [newOrder, ...orders] })
      },
      
      updateOrderStatus: (orderId, status) => {
        const { orders } = get()
        const newOrders = orders.map(order =>
          order.id === orderId ? { ...order, status } : order
        )
        set({ orders: newOrders })
      },
      
      setCurrentPage: (page) => set({ currentPage: page }),
      
      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'ckd-restaurant-store',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        cart: state.cart,
        cartTotal: state.cartTotal,
        cartCount: state.cartCount,
        foods: state.foods,
        orders: state.orders,
      }),
    }
  )
)

export default useStore
