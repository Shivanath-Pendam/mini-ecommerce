export const getCartFromStorage = () => {
  if (typeof window === 'undefined') return [];
  try {
    const item = localStorage.getItem('cart');
    return item ? JSON.parse(item) : [];
  } catch (error) {
    console.error('Failed to parse cart from storage', error);
    return [];
  }
};

export const saveCartToStorage = (cart: any[]) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('cart', JSON.stringify(cart));
  } catch (error) {
    console.error('Failed to save cart to storage', error);
  }
};
