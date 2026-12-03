import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <main className='flex items-center gap-4 justify-center bg-[#F7F5F2] min-h-screen px-4 py-12'>
      <Link href="/table" className='px-4 py-2 bg-[#292524] text-white rounded-lg hover:bg-[#78716C] transition-colors'>Go to Table</Link>
      <Link href="/form" className='px-4 py-2 bg-[#292524] text-white rounded-lg hover:bg-[#78716C] transition-colors'>Go to Form</Link>
      
    </main>
  )
}

export default page
