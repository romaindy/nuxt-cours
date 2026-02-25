export const useCartStore = defineStore('cart', () => {
  type CartItem = Product & {
    quantity: number
  }

  const cart = ref<CartItem[]>([])

  const totalItems = computed(() =>
    cart.value.reduce((total, item) => {
      return total + item.quantity
    }, 0),
  )

  const totalCart = computed(() =>
    cart.value.reduce((total, item) => {
      return total + item.price * item.quantity
    }, 0),
  )

  function addToCart(product: Product) {
    const existingItem = cart.value.find((item) => item.id === product.id)

    if (existingItem) {
      if (existingItem.quantity < existingItem.stock) {
        existingItem.quantity++
      }
    } else {
      cart.value.push({
        ...product,
        quantity: 1,
      })
    }
  }

  function changeQuantity(product: Product, quantity: number) {
    const item = cart.value.find((item) => item.id === product.id)

    if (!item) return

    if (quantity <= 0) {
      removeFromCart(product)
      return
    }

    if (quantity > item.stock) {
      item.quantity = item.stock
    } else {
      item.quantity = quantity
    }
  }

  function removeFromCart(product: Product) {
    cart.value = cart.value.filter((item) => item.id !== product.id)
  }

  return { cart, totalItems, totalCart, addToCart, changeQuantity, removeFromCart }
})
