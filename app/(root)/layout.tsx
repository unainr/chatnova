import Footer from '@/components/ui/header/Footer'
import MainHeader from '@/components/ui/header/navbar'
import React from 'react'

const layout = ({children}: {children: React.ReactNode}) => {
  return (
    <>
    <MainHeader/>
    {children}
    <Footer/>
    </>
  )
}

export default layout