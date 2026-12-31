
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  FiShoppingCart,
  FiZap,
  FiMinus,
  FiPlus,
  FiStar,
  FiTruck,
  FiShield,
  FiRefreshCw
} from 'react-icons/fi'

const ProductInformation = ({ product }) => {
  const router = useRouter()

  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || null
  )

  if (!product) return null

  const currentPrice = Number(selectedSize?.price ?? product.price ?? 0)
  const originalPrice = Number(
    selectedSize?.originalPrice ?? product.originalPrice ?? 0
  )

  const discount = originalPrice > currentPrice
    ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
    : 0

  const handleAddToCart = () => {
    addToCart(product.id, selectedSize, quantity)
  }

  const handleBuyNow = () => {
    addToCart(product.id, selectedSize, quantity)
    router.push('/cart')
  }

  return (
    <div className="w-full pb-10">

      <div className="flex items-center gap-2">
        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FF7518]">
          {product.category || 'Sports Nutrition'}
        </span>

        <span className="text-xs font-semibold text-green-600">
          In Stock
        </span>
      </div>

      <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl lg:text-5xl">
        {product.name}
      </h1>

      <div className="mt-3 border-t border-gray-100" />

      <div>
        <div className="flex flex-wrap items-center gap-3">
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
      </div>

      <p className="mt-6 text-sm leading-7 text-gray-500">
        {product.description || 'Premium sports nutrition designed to support your fitness journey and performance.'}
      </p>

      {product.sizes?.length > 0 && (
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#171717]">
              Select Weight
            </h3>

            <span className="text-xs text-gray-400">
              {selectedSize?.label || selectedSize?.size}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {product.sizes.map((size, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`rounded-xl border p-3 text-center transition-all ${
                  selectedSize === size
                    ? 'border-[#FF7518] bg-orange-50'
                    : 'border-gray-200 hover:border-gray-400'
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

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <div className="flex h-12 items-center rounded-lg border border-gray-200">
          <button
            type="button"
            className="px-4 text-gray-500 disabled:opacity-30"
          >
            <FiMinus />
          </button>

          <span className="min-w-8 text-gray-600 text-center text-sm font-bold">
            1
          </span>

          <button
            type="button"
            className="px-4 text-gray-500"
          >
            <FiPlus />
          </button>
        </div>

        <button
          type="button"
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#171717] px-5 text-sm font-bold text-white transition hover:bg-[#333]"
        >
          <FiShoppingCart size={17} />
          Add To Cart
        </button>
      </div>

      <button
        type="button"
        className="mt-4 flex h-13 w-full items-center justify-center gap-2 rounded-lg bg-[#FF7518] px-5 text-sm font-bold text-white transition hover:bg-[#e85e08]"
      >
        <FiZap size={17} />
        Buy Now
      </button>

      <div className="my-8 border-t border-gray-100" />

      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: FiTruck, title: 'Fast Delivery', subtitle: 'Quick shipping' },
          { icon: FiShield, title: 'Secure Payment', subtitle: 'Safe checkout' },
          { icon: FiRefreshCw, title: 'Easy Support', subtitle: 'We are here' },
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
