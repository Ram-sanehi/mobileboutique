import React, { createContext, useContext, useState, useEffect } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../services/supabase';

// Static asset mapping for React Native packager
const catBridal = require('../../assets/images/cat-bridal.jpg');
const catReception = require('../../assets/images/cat-reception.jpg');
const catBlouse = require('../../assets/images/cat-blouse.jpg');
const catFestive = require('../../assets/images/cat-festive.jpg');
const catIndo = require('../../assets/images/cat-indowestern.jpg');
const catTraditional = require('../../assets/images/cat-traditional.jpg');

export interface Product {
  id: number;
  name: string;
  price: string;
  img: any; // required image source
  cat: string;
  craftsmanship?: string;
  details?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  bust?: string;
  waist?: string;
  hips?: string;
  height?: string;
  customNotes?: string;
  shippingAddress?: string;
}

export interface OrderItem {
  id: string;
  productId: number;
  productName: string;
  price: string;
  img: any;
  quantity: number;
}

export interface UserOrder {
  id: string;
  date: string;
  items: OrderItem[];
  status: string;
}

export const PRODUCTS: Product[] = [
  { 
    id: 1, 
    name: "The Noor Bridal Lehenga — Ivory & Hand-Woven Seed Pearls", 
    price: "₹ 1,85,000", 
    img: catBridal, 
    cat: "Bridal",
    craftsmanship: "Hand-embroidered over 250 artisan hours with pure zari and custom bridal fitting sessions.",
    details: "Designed for moments that become memories. The Noor Lehenga is crafted slowly by master artisans in Uttar Pradesh, hand-knotting hundreds of tiny seed pearls and silver zari threads on a double-lined raw silk base. Features a flattering made-to-measure bridal flare and a soft, comfortable pure mulmul silk lining."
  },
  { 
    id: 2, 
    name: "The Seher Draped Gown — Liquid Champagne Silk", 
    price: "₹ 96,000", 
    img: catReception, 
    cat: "Reception",
    craftsmanship: "Meticulous silk draping and tailoring precision, crafted with pure handloom mulberry silk.",
    details: "Crafted for celebrations that stay with you forever. The Seher Gown is a modern study of Indian elegance, hand-draped from single-origin mulberry silk. Its cowl neckline and soft interior boning provide a sculpted silhouette that moves with liquid grace under banquet lighting."
  },
  { 
    id: 3, 
    name: "The Mehrunisa Blouse — Bullion Rose Hand-Embroidery", 
    price: "₹ 24,500", 
    img: catBlouse, 
    cat: "Blouses",
    craftsmanship: "Delicate bullion hand-embroidery by generational artisans, custom fitted to your posture.",
    details: "A sensory masterpiece of traditional Indian needlework. The Mehrunisa Blouse features hand-sewn bullion roses and fine leaf motifs, detailed with delicate micro-beads. Constructed with comfort-stretch cotton lining to serve as a second skin for day-long wedding festivities."
  },
  { 
    id: 4, 
    name: "The Gul-Dasta Anarkali — Twenty-Four Flared Silk Panels", 
    price: "₹ 72,000", 
    img: catFestive, 
    cat: "Festive",
    craftsmanship: "Twenty-four hand-stitched silk panels with soft handloom lining and custom fitting trials.",
    details: "Created for brides who value timeless elegance. The Gul-Dasta features twenty-four individual silk panels sewn with unhurried precision to create dramatic, airy movement. Fully lined with handloom cotton for comforting luxury and finished with subtle gold piping."
  },
  { 
    id: 5, 
    name: "The Tara Cape Ensemble — Silver Beadwork & Flowing Crepe", 
    price: "₹ 64,000", 
    img: catIndo, 
    cat: "Indo-Western",
    craftsmanship: "Hand-finished silver beadwork details, designed for contemporary celebrations.",
    details: "A modern couture silhouette combining structured high-waisted trousers with an airy, hand-loomed sheer cape. The Tara Ensemble features minimal, hand-finished silver glass beads along the collar, catching light beautifully during wedding cocktails."
  },
  { 
    id: 6, 
    name: "The Afreen Heritage Saree — Handloomed Benarasi Zari", 
    price: "₹ 48,000", 
    img: catTraditional, 
    cat: "Traditional",
    craftsmanship: "Woven on traditional Varanasi pit-looms with pure zari border detailing.",
    details: "Rooted in Indian bridal craftsmanship, the Afreen Saree is hand-woven slowly over three weeks. The rich olive green hand-spun silk is elevated by a heritage gold-thread zari border, draping with natural luxury and carrying decades of artisan history."
  },
  { 
    id: 7, 
    name: "The Mastani Bridal Lehenga — Cream & Hand-Knotted Tassels", 
    price: "₹ 1,42,000", 
    img: catBridal, 
    cat: "Bridal",
    craftsmanship: "Cascading hand-knotted pearl drops, including multiple fitting trials and custom modifications.",
    details: "A soft, romantic look adorned with hand-stitched glass beads and cascading seed pearls that sway gently. Lined with premium satin-silk and tailored specifically to your measurements to feel completely personal."
  },
  { 
    id: 8, 
    name: "The Zoya Draped Ensemble — Champagne Tissue Silk", 
    price: "₹ 88,000", 
    img: catReception, 
    cat: "Reception",
    craftsmanship: "Tissue-silk draping precision with subtle gold handloom detailing.",
    details: "Designed for reception evenings, the Zoya is constructed from luminous tissue-silk with minimal gold threadwork. Features an asymmetrical neckline and clean hand-finishing that embodies unhurried luxury."
  },
  { 
    id: 9, 
    name: "The Nisha Organza Lehenga — Hand-Painted Florals & Silk Thread", 
    price: "₹ 56,000", 
    img: catFestive, 
    cat: "Festive",
    craftsmanship: "Hand-painted flora on sheer organza with delicate pastel embroidery.",
    details: "Perfect for outdoor sangeets or daytime family celebrations. The Nisha features hand-painted floral motifs on lightweight, premium organza, accented with hand-sewn pastel silk threadwork for a joyous, breezy drape."
  },
];

interface StoreContextType {
  cart: CartItem[];
  wishlist: Product[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
  clearCart: () => void;
  
  // UI states compatibility
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  wishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;

  // Auth States & Handlers
  user: UserProfile | null;
  loadingUser: boolean;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  signIn: (credential: string, password: string, type?: 'email' | 'phone') => Promise<boolean>;
  signUp: (profile: Omit<UserProfile, 'id'> & { password: string }) => Promise<boolean>;
  signOut: () => Promise<void>;
  updateProfile: (profile: Partial<UserProfile>) => Promise<boolean>;
  
  // Protected action prompting
  triggerProtectedAction: (action: () => void) => void;
  protectedPromptOpen: boolean;
  setProtectedPromptOpen: (open: boolean) => void;

  // Orders/Inquiries history
  orders: UserOrder[];
  submitInquiry: () => Promise<boolean>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  // Auth States
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [protectedPromptOpen, setProtectedPromptOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);
  const [orders, setOrders] = useState<UserOrder[]>([]);

  // Load from AsyncStorage on mount
  useEffect(() => {
    const loadSavedData = async () => {
      try {
        const savedCart = await AsyncStorage.getItem('sanjh_cart');
        const savedWishlist = await AsyncStorage.getItem('sanjh_wishlist');
        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error('AsyncStorage load error:', e);
      }
    };
    loadSavedData();
  }, []);

  // Save to AsyncStorage when changed
  const saveCart = async (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      await AsyncStorage.setItem('sanjh_cart', JSON.stringify(newCart));
    } catch (e) {
      console.error(e);
    }
  };

  const saveWishlist = async (newWishlist: Product[]) => {
    setWishlist(newWishlist);
    try {
      await AsyncStorage.setItem('sanjh_wishlist', JSON.stringify(newWishlist));
    } catch (e) {
      console.error(e);
    }
  };

  const addToCart = (product: Product, quantity = 1) => {
    const action = () => {
      const existing = cart.find((item) => item.product.id === product.id);
      let newCart: CartItem[];
      if (existing) {
        newCart = cart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newCart = [...cart, { product, quantity }];
      }
      saveCart(newCart);
      Alert.alert('Inquiry Bag', `Added ${product.name} to inquiry bag`);
    };

    triggerProtectedAction(action);
  };

  const removeFromCart = (productId: number) => {
    const item = cart.find((i) => i.product.id === productId);
    const newCart = cart.filter((item) => item.product.id !== productId);
    saveCart(newCart);
    if (item) {
      Alert.alert('Inquiry Bag', `Removed ${item.product.name} from inquiry bag`);
    }
  };

  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const newCart = cart.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    saveCart(newCart);
  };

  const toggleWishlist = (product: Product) => {
    const isLiked = wishlist.some((item) => item.id === product.id);
    let newWishlist: Product[];
    if (isLiked) {
      newWishlist = wishlist.filter((item) => item.id !== product.id);
      Alert.alert('Wishlist', `Removed ${product.name} from wishlist`);
    } else {
      newWishlist = [...wishlist, product];
      Alert.alert('Wishlist', `Saved ${product.name} to wishlist`);
    }
    saveWishlist(newWishlist);
  };

  const isInWishlist = (productId: number) => {
    return wishlist.some((item) => item.id === productId);
  };

  const clearCart = () => {
    saveCart([]);
  };

  // Auth Operations
  useEffect(() => {
    const initAuth = async () => {
      if (supabase) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .single();

            if (profile) {
              let localData: any = {};
              try {
                const localStr = await AsyncStorage.getItem(`sanjh_profile_${profile.id}`);
                if (localStr) localData = JSON.parse(localStr);
              } catch (e) {
                console.error(e);
              }
              const uProf = {
                id: profile.id,
                name: profile.name,
                email: profile.email,
                phone: profile.phone,
                bust: profile.bust || localData.bust || '',
                waist: profile.waist || localData.waist || '',
                hips: profile.hips || localData.hips || '',
                height: profile.height || localData.height || '',
                customNotes: profile.custom_notes || localData.customNotes || '',
                shippingAddress: profile.shipping_address || localData.shippingAddress || '',
              };
              setUser(uProf);
              fetchSupabaseUserData(profile.id);
            } else {
              const name = session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Guest';
              const newProf = {
                id: session.user.id,
                name,
                email: session.user.email || '',
                phone: session.user.user_metadata?.phone || '',
              };
              await supabase.from('profiles').insert([newProf]);
              setUser(newProf);
            }
          } else {
            await loadMockUser();
          }

          const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (session?.user) {
              const { data: profile } = await supabase!
                .from('profiles')
                .select('*')
                .eq('id', session.user.id)
                .single();

              if (profile) {
                let localData: any = {};
                try {
                  const localStr = await AsyncStorage.getItem(`sanjh_profile_${profile.id}`);
                  if (localStr) localData = JSON.parse(localStr);
                } catch (e) {
                  console.error(e);
                }
                setUser({
                  id: profile.id,
                  name: profile.name,
                  email: profile.email,
                  phone: profile.phone,
                  bust: profile.bust || localData.bust || '',
                  waist: profile.waist || localData.waist || '',
                  hips: profile.hips || localData.hips || '',
                  height: profile.height || localData.height || '',
                  customNotes: profile.custom_notes || localData.customNotes || '',
                  shippingAddress: profile.shipping_address || localData.shippingAddress || '',
                });
                fetchSupabaseUserData(profile.id);
              }
            } else {
              setUser(null);
              setOrders([]);
            }
          });

          return () => subscription.unsubscribe();
        } catch (e) {
          console.error('Supabase init error:', e);
          await loadMockUser();
        }
      } else {
        await loadMockUser();
      }
      setLoadingUser(false);
    };

    initAuth();
  }, []);

  const loadMockUser = async () => {
    try {
      const saved = await AsyncStorage.getItem('sanjh_auth_user');
      if (saved) {
        const u = JSON.parse(saved);
        let localData: any = {};
        try {
          const localStr = await AsyncStorage.getItem(`sanjh_profile_${u.id}`);
          if (localStr) localData = JSON.parse(localStr);
        } catch (e) {
          console.error(e);
        }
        setUser({ ...u, ...localData });
        const mockOrders = await AsyncStorage.getItem(`sanjh_orders_${u.id}`);
        if (mockOrders) {
          setOrders(JSON.parse(mockOrders));
        }
      } else {
        setUser(null);
        setOrders([]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchSupabaseUserData = async (userId: string) => {
    if (!supabase) return;
    try {
      const { data: ords } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', userId);
      if (ords) {
        setOrders(ords.map(o => ({
          id: o.id,
          date: new Date(o.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
          items: o.items,
          status: o.status
        })));
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Trigger pending action after successful authentication
  useEffect(() => {
    if (user && pendingAction) {
      pendingAction();
      setPendingAction(null);
      setProtectedPromptOpen(false);
    }
  }, [user, pendingAction]);

  const signIn = async (credential: string, password: string, type: 'email' | 'phone' = 'email'): Promise<boolean> => {
    if (supabase) {
      const loginParams = type === 'email' 
        ? { email: credential, password }
        : { phone: credential, password };
      const { error } = await supabase.auth.signInWithPassword(loginParams as any);
      if (error) {
        Alert.alert('Sign In Error', error.message);
        return false;
      }
      Alert.alert('Sign In Success', 'Signed in successfully!');
      return true;
    } else {
      try {
        const usersStr = await AsyncStorage.getItem('sanjh_users') || '[]';
        const users = JSON.parse(usersStr);
        const matched = users.find((u: any) => {
          if (type === 'email') {
            return u.email?.toLowerCase() === credential.toLowerCase() && u.password === password;
          } else {
            return u.phone === credential && u.password === password;
          }
        });
        if (matched) {
          const uProfile = { id: matched.id, name: matched.name, email: matched.email || '', phone: matched.phone || '' };
          setUser(uProfile);
          await AsyncStorage.setItem('sanjh_auth_user', JSON.stringify(uProfile));
          const mockOrders = await AsyncStorage.getItem(`sanjh_orders_${matched.id}`);
          if (mockOrders) {
            setOrders(JSON.parse(mockOrders));
          } else {
            setOrders([]);
          }
          Alert.alert('Welcome Back', `Welcome back, ${matched.name}!`);
          return true;
        } else {
          Alert.alert('Access Denied', `Invalid ${type === 'email' ? 'email' : 'phone number'} or password.`);
          return false;
        }
      } catch (e) {
        console.error(e);
        return false;
      }
    }
  };

  const signUp = async (profile: Omit<UserProfile, 'id'> & { password: string }): Promise<boolean> => {
    if (supabase) {
      const signUpParams = profile.email 
        ? {
            email: profile.email,
            password: profile.password,
            options: {
              data: {
                full_name: profile.name,
                phone: profile.phone || '',
              }
            }
          }
        : {
            phone: profile.phone,
            password: profile.password,
            options: {
              data: {
                full_name: profile.name,
                email: profile.email || '',
              }
            }
          };
      const { data, error } = await supabase.auth.signUp(signUpParams as any);
      if (error) {
        Alert.alert('Registration Error', error.message);
        return false;
      }
      if (data.user) {
        const newProf = {
          id: data.user.id,
          name: profile.name,
          email: profile.email || '',
          phone: profile.phone || '',
        };
        try {
          await supabase.from('profiles').insert([newProf]);
        } catch (e) {
          console.error(e);
        }
        setUser(newProf);
        Alert.alert('Registration Success', 'Account created successfully!');
        return true;
      }
      return false;
    } else {
      try {
        const usersStr = await AsyncStorage.getItem('sanjh_users') || '[]';
        const users = JSON.parse(usersStr);
        
        if (profile.email && users.some((u: any) => u.email?.toLowerCase() === profile.email?.toLowerCase())) {
          Alert.alert('Registration Error', 'An account with this email already exists.');
          return false;
        }
        if (profile.phone && users.some((u: any) => u.phone === profile.phone)) {
          Alert.alert('Registration Error', 'An account with this phone number already exists.');
          return false;
        }
        
        const newId = `u-${Date.now()}`;
        const newUser = { id: newId, ...profile };
        users.push(newUser);
        await AsyncStorage.setItem('sanjh_users', JSON.stringify(users));

        const uProfile = { id: newId, name: profile.name, email: profile.email || '', phone: profile.phone || '' };
        setUser(uProfile);
        await AsyncStorage.setItem('sanjh_auth_user', JSON.stringify(uProfile));
        setOrders([]);
        Alert.alert('Registration Success', 'Account created successfully!');
        return true;
      } catch (e) {
        console.error(e);
        return false;
      }
    }
  };

  const signOut = async () => {
    try {
      if (supabase) {
        await supabase.auth.signOut();
      }
      setUser(null);
      setOrders([]);
      await AsyncStorage.removeItem('sanjh_auth_user');
      Alert.alert('Signed Out', 'Signed out of your account.');
    } catch (e) {
      console.error(e);
    }
  };

  const updateProfile = async (updates: Partial<UserProfile>): Promise<boolean> => {
    if (!user) return false;
    const newProfile = { ...user, ...updates };

    // Save locally first
    try {
      await AsyncStorage.setItem(`sanjh_profile_${user.id}`, JSON.stringify(newProfile));
      await AsyncStorage.setItem('sanjh_auth_user', JSON.stringify(newProfile));
    } catch (e) {
      console.error('Local profile save error:', e);
    }

    if (supabase) {
      try {
        const { error } = await supabase
          .from('profiles')
          .update({
            name: newProfile.name,
            phone: newProfile.phone,
            bust: newProfile.bust,
            waist: newProfile.waist,
            hips: newProfile.hips,
            height: newProfile.height,
            custom_notes: newProfile.customNotes,
            shipping_address: newProfile.shippingAddress,
          })
          .eq('id', user.id);
        
        if (error) {
          console.warn('Supabase full profile update failed, trying fallback:', error.message);
          const { error: fallbackError } = await supabase
            .from('profiles')
            .update({
              name: newProfile.name,
              phone: newProfile.phone,
            })
            .eq('id', user.id);
          
          if (fallbackError) {
            Alert.alert('Error', fallbackError.message);
            return false;
          }
        }
      } catch (e) {
        console.error('Supabase profile update exception:', e);
      }
      setUser(newProfile);
      Alert.alert('Success', 'Profile updated successfully!');
      return true;
    } else {
      try {
        setUser(newProfile);
        const usersStr = await AsyncStorage.getItem('sanjh_users') || '[]';
        const users = JSON.parse(usersStr);
        const idx = users.findIndex((u: any) => u.id === user.id);
        if (idx !== -1) {
          users[idx] = { ...users[idx], ...updates };
          await AsyncStorage.setItem('sanjh_users', JSON.stringify(users));
        }
        Alert.alert('Success', 'Profile updated successfully!');
        return true;
      } catch (e) {
        console.error(e);
        return false;
      }
    }
  };

  const triggerProtectedAction = (action: () => void) => {
    if (user) {
      action();
    } else {
      setPendingAction(() => action);
      setProtectedPromptOpen(true);
    }
  };

  const submitInquiry = async (): Promise<boolean> => {
    if (!user) return false;
    if (cart.length === 0) return false;

    // Convert local products to order items
    const orderItems: OrderItem[] = cart.map(item => ({
      id: `oi-${Date.now()}-${item.product.id}`,
      productId: item.product.id,
      productName: item.product.name,
      price: item.product.price,
      img: item.product.img,
      quantity: item.quantity
    }));

    const newOrder: UserOrder = {
      id: `SB-INQ-${Date.now().toString().slice(-5)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      items: orderItems,
      status: 'Inquiry Submitted'
    };

    if (supabase) {
      try {
        const { error } = await supabase
          .from('orders')
          .insert([{
            id: newOrder.id,
            user_id: user.id,
            items: newOrder.items,
            status: newOrder.status,
            created_at: new Date().toISOString()
          }]);
        if (error) {
          Alert.alert('Error', error.message);
          return false;
        }
        setOrders([newOrder, ...orders]);
      } catch (e) {
        console.error(e);
      }
    } else {
      try {
        const updatedOrders = [newOrder, ...orders];
        setOrders(updatedOrders);
        await AsyncStorage.setItem(`sanjh_orders_${user.id}`, JSON.stringify(updatedOrders));
      } catch (e) {
        console.error(e);
        return false;
      }
    }

    clearCart();
    Alert.alert('Inquiry Placed', 'Your inquiry request has been submitted successfully. A representative will contact you shortly.');
    return true;
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        searchQuery,
        setSearchQuery,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleWishlist,
        isInWishlist,
        clearCart,
        cartOpen,
        setCartOpen,
        wishlistOpen,
        setWishlistOpen,
        user,
        loadingUser,
        authModalOpen,
        setAuthModalOpen,
        signIn,
        signUp,
        signOut,
        updateProfile,
        triggerProtectedAction,
        protectedPromptOpen,
        setProtectedPromptOpen,
        orders,
        submitInquiry
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
