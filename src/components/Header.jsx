import React from 'react'
import "./Header.css"
import logo from "../assets/image.png"

export default function Header() {
  return (
    <div>
        <header>
            <nav>
                <a href="#"><span>Home</span></a>
                <a href="#">Shop All</a>
                <a href="#">Blog</a>
                <img src={logo} alt="" />
                <a href="#">About Us</a>
                <input type="text" name="" id="" className='search'
                placeholder='Search Product'/>
            </nav>
        </header>
    </div>
  )
}
