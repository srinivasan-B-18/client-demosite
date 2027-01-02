
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  FiShoppingCart,
  FiZap,
  FiMinus,
  FiPlus,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiCheck
} from 'react-icons/fi'

const ProductInformation = ({ product, addToCart }) => {
  const router = useRouter()

  const [quantity, setQuantity] = useState(1)
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0)
  const [added, setAdded] = useState(false)
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    setSelectedSizeIndex(0)
    setQuantity(1)
    setAdded(false)
  }, [product?.id])

  if (!product) return null

  const sizes = Array.isArray(product.sizes) ? product.sizes : []
  const selectedSize = sizes[selectedSizeIndex] || null

  const currentPrice = Number(
    selectedSize?.price ?? product.price ?? 0
  )

  const originalPrice = Number(
    selectedSize?.originalPrice ??
    selectedSize?.original_price ??
    product.originalPrice ??
    product.original_price ??
    0
  )

  const discount = originalPrice > currentPrice
    ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
    : 0

  const handleAddToCart = async () => {
    if (adding || !addToCart) return

    try {
      setAdding(true)

      await addToCart(product, selectedSize, quantity)

      setAdded(true)
    } catch (error) {
      console.error('Add to cart error:', error)
    } finally {
      setAdding(false)
    }
  }

  const handleSizeChange = (index) => {
    setSelectedSizeIndex(index)
    setAdded(false)
  }

  return (
    <div className="w-full pb-10">

      {/* Category and Stock */}
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FF7518]">
          {product.category || 'Sports Nutrition'}
        </span>

        <span className="text-xs font-semibold text-green-600">
          In Stock
        </span>
      </div>

      {/* Product Name */}
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl lg:text-5xl">
        {product.name}
      </h1>

      <div className="mt-4 border-t border-gray-100" />

      {/* Price */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <h2 className="text-3xl font-extrabold text-[#171717]">
          ₹{currentPrice.toLocaleString('en-IN')}
        </h2>

        {originalPrice > currentPrice && (
          <>
            <span className="text-lg text-gray-400 line-through">
              ₹{originalPrice.toLocaleString('en-IN')}
            </span>

            <span className="rounded-md bg-orange-50 px-2 py-1 text-xs font-bold text-[#FF7518]">
              {discount}% OFF
            </span>
          </>
        )}
      </div>

      <p className="mt-2 text-xs text-gray-400">
        Inclusive of all taxes
      </p>

      {/* Description */}
      <p className="mt-6 text-sm leading-7 text-gray-500">
        {product.description ||
          'Premium sports nutrition designed to support your fitness journey and performance.'}
      </p>

      {/* Size Selection */}
      {sizes.length > 0 && (
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#171717]">
              Select Weight
            </h3>

            <span className="text-xs font-medium text-[#FF7518]">
              {selectedSize?.label || selectedSize?.size}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {sizes.map((size, index) => (
              <button
                key={`${product.id}-${index}`}
                type="button"
                onClick={() => handleSizeChange(index)}
                className={`rounded-xl border p-3 text-center transition-all duration-200 ${
                  selectedSizeIndex === index
                    ? 'border-[#FF7518] bg-orange-50 shadow-sm'
                    : 'border-gray-200 bg-white hover:border-gray-400'
                }`}
              >
                <span className="block text-sm font-bold text-[#171717]">
                  {size.label || size.size}
                </span>

                <span className="mt-1 block text-xs text-gray-500">
                  ₹{Number(size.price).toLocaleString('en-IN')}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity and Add to Cart */}
      <div className="mt-8 flex flex-wrap items-center gap-4">

        <div className="flex h-12 items-center rounded-lg border border-gray-200">
          <button
            type="button"
            onClick={() => {
              setQuantity(prev => Math.max(1, prev - 1))
              setAdded(false)
            }}
            disabled={quantity <= 1}
            className="px-4 text-gray-500 disabled:opacity-30"
          >
            <FiMinus />
          </button>

          <span className="min-w-8 text-center text-sm font-bold text-gray-700">
            {quantity}
          </span>

          <button
            type="button"
            onClick={() => {
              setQuantity(prev => prev + 1)
              setAdded(false)
            }}
            className="px-4 text-gray-500"
          >
            <FiPlus />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={adding}
          className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-lg px-5 text-sm font-bold text-white transition-all duration-300 disabled:opacity-60 ${
            added
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-[#171717] hover:bg-[#333]'
          }`}
        >
          {added ? (
            <>
              <FiCheck size={18} />
              Added to Cart
            </>
          ) : (
            <>
              <FiShoppingCart size={17} />
              {adding ? 'Adding...' : 'Add To Cart'}
            </>
          )}
        </button>
      </div>

      {/* Buy Now */}
      <button
        type="button"
        onClick={async () => {
          if (adding) return

          await addToCart(product, selectedSize, quantity)
          router.push('/cart')
        }}
        className="mt-4 flex h-13 w-full items-center justify-center gap-2 rounded-lg bg-[#FF7518] px-5 text-sm font-bold text-white transition hover:bg-[#e85e08]"
      >
        <FiZap size={17} />
        Buy Now
      </button>

      {/* Delivery Features */}
      <div className="my-8 border-t border-gray-100" />

      <div className="grid grid-cols-3 gap-3">
        {[
          {
            icon: FiTruck,
            title: 'Fast Delivery',
            subtitle: 'Quick shipping'
          },
          {
            icon: FiShield,
            title: 'Secure Payment',
            subtitle: 'Safe checkout'
          },
          {
            icon: FiRefreshCw,
            title: 'Easy Support',
            subtitle: 'We are here'
          }
        ].map(({ icon: Icon, title, subtitle }) => (
          <div key={title} className="text-center">
            <Icon className="mx-auto text-[#FF7518]" size={21} />

            <p className="mt-2 text-[10px] font-bold text-[#171717] sm:text-xs">
              {title}
            </p>

            <p className="mt-1 text-[9px] text-gray-400">
              {subtitle}
            </p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default ProductInformation
