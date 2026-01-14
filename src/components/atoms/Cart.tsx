'use client'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Cart = ({ subject }: { subject: any }) => {
  return (
    <div className="relative h-112 w-full rounded overflow-hidden shadow-lg">
      <Link href={`/home/exams`}>
      {/* <Link href={`/subjects/${subject._id}`}> */}
        <div className="block w-full h-full relative group ">
          <Image
            src={subject.icon}
            alt={subject.name}
            fill
            style={{ objectFit: 'cover' }} 
            className="transition-transform duration-300 group-hover:scale-105"
          />

          <div className="absolute bottom-2 left-2 w-[96%] bg-primary-blur  text-white py-2 px-3">
            <span className="font-medium text-sm">{subject.name}</span>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default Cart
