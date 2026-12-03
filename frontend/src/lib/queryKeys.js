// Saare react-query keys ek jagah: invalidate karte waqt typo ka masla nahi
export const queryKeys = {
  products: (params) => ["products", params],
  productCount: ["products", "count"],
  cart: ["cart"],
  myOrders: ["orders", "mine"],
  allOrders: ["orders", "all"],
  contacts: ["contacts"],
};
