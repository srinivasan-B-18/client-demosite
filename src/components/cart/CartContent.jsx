
'use client'

import { useAppContext } from '@/context/AppContext'
import React from 'react'
import Link from 'next/link'
import CartItem from './CartItem'
import CartPrice from './CartPrice'
import { FiShoppingBag } from 'react-icons/fi'

const CartContent = () => {
  const {
    cartItems,
    incQty,
    decQty,
    removeCart,
    clearCart
  } = useAppContext()

  if (!Array.isArray(cartItems)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white text-black">
        Loading...
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white text-black px-5">
        <FiShoppingBag size={55} className="text-gray-400 mb-5" />

        <h1 className="text-2xl font-bold">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mt-2 text-center">
          Looks like you haven't added anything to your cart yet.
        </p>

        <Link
          href="/shop"
          className="mt-6 bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col md:grid grid-cols-6 min-h-screen bg-white text-black pt-28 md:pt-32 p-5 md:p-10 gap-10">

      <div className="col-span-4 flex flex-col gap-4">
        {cartItems.map((product) => (
          <CartItem
            key={`${product.id}-${product.size}`}
            product={product}
            incQty={incQty}
            decQty={decQty}
            removeCart={removeCart}
            clearCart={clearCart}
          />
        ))}
      </div>

      <div className="col-span-2">
        <CartPrice cart={cartItems} />
      </div>

    </div>
  )
}

export default CartContent
