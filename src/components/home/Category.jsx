'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useAppContext } from '@/context/AppContext'
import { FiArrowUpRight } from 'react-icons/fi'

const Category = () => {
  const { category } = useAppContext()
  console.log(category)

  if (!category) return null

  return (
    <section className="bg-[#101010] px-4 py-12 md:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#FF7518]">
              Find your fuel
            </p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Shop by <span className="text-[#FF7518]">Category.</span>
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              Find the right fuel for your fitness journey.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {category.map((item) => (
            <Link
              href={`/shop?category=${item.id}`}
              key={item.id}
              className="group relative h-64 overflow-hidden rounded-xl border border-white/10 bg-[#1c1c1c] sm:h-72"
            >
              <Image
              src={item.image}
              alt={item.name}
              width={300}
              height={300}
              className='object-cover w-full h-full'
              unoptimized
            />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-4">
                <div>
                  <p className="mb-2 text-[9px] font-bold uppercase tracking-[2px] text-[#FF7518]">
                    Explore products
                  </p>
                  <h3 className="text-lg font-bold text-white">
                    {item.name}
                  </h3>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all group-hover:bg-[#FF7518]">
                  <FiArrowUpRight size={20} />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Category