import Image from 'next/image'
import React from 'react'

const DisplayBanner = ({courseBannerUrl, courseBannerAlt}) => {
  return (
    <div className='border rounded-lg p-3'>
        <Image src={courseBannerUrl} alt={courseBannerAlt} width={1000} height={500} />
    </div>
  )
}

export default DisplayBanner