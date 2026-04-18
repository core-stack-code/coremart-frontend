import React from 'react'
import { Typography } from '@/components/ui/typography'
import { Button } from '@/components/ui/button'

const heroSectionInfo = [
  { value: '20+', lable: 'YEARS OF EXPERIENCE' },
  { value: '21+', lable: 'HAPPY CUSTOMERS' },
  { value: '150+', lable: 'PRODUCT BRAND' }
]


const HeroSection: React.FC = () => {
  return (
    <div className='w-full flex justify-between gap-9 rounded-3xl bg-[#EEEBEE] px-10 py-8'>
      <div className='w-full flex flex-col gap-12 mt-12'>
        <Typography variant='large' className='font-bold text-8xl uppercase'>STYLE STAR <br /> AT THE CORE</Typography>
        <Typography variant='body'>Dress to impress with our latest collection, curated for trendsetters seeking chic and timeless style. Elevate your wardrobe today!</Typography>


        <div className='flex gap-3'>
          <Button className='text-white px-15 py-7 rounded-full'>Buy Now</Button>
        </div>

        <div className='flex justify-between gap-5'>
          {
            heroSectionInfo.map((item, index) => (
              <div key={index} className='flex flex-col items-center gap-3'>
                <Typography variant='large' className='font-bold text-5xl'>{item.value}</Typography>
                <Typography variant='muted'>{item.lable}</Typography>
              </div>
            ))
          }
        </div>
      </div>
      <div className='w-full h-full flex flex-col gap-4'>
        <div className='w-full max-h-90 flex gap-4'>
          <div className='rounded-tl-[60px] rounded-br-[60px] overflow-hidden'>
            <img src='/Hero-Section/hero1.svg' alt='banner' className='w-full' />
          </div>
          <div className='rounded-bl-[60px] rounded-tr-[60px] overflow-hidden'>
            <img src='/Hero-Section/hero2.svg' alt='banner' className='w-full' />
          </div>
        </div>
        <div className='w-full max-h-90 flex gap-4'>
          <div className='rounded-bl-[60px] rounded-tr-[60px] overflow-hidden'>
            <img src='/Hero-Section/hero3.svg' alt='banner' className='w-full' />
          </div>
          <div className='rounded-tl-[60px] rounded-br-[60px] overflow-hidden'>
            <img src='/Hero-Section/hero4.svg' alt='banner' className='w-full' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
