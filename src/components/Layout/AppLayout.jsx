import React from 'react'
import Header from '../UI/Header'
import Footer from '../UI/Footer'
import Home from '../pages/Home'
import { Outlet } from 'react-router-dom'
import ScrollToTop from '../utils/ScrollToTop'

function AppLayout() {
  return (
    <>
    <ScrollToTop />
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default AppLayout
