import React from 'react'
import Navbar from '../components/navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../components/footer/Footer'
import style from './mainLayout.module.css'

export default function MainLayout() {
  return (
    <>
      <div className={style.layout}>
        <Navbar />
        <main> 
          <Outlet />
        </main>
        <Footer />
      </div>

    </>
  )
}
