import React from 'react'
import {Link} from 'react-router-dom'
import img1 from '../../assets/images/logo.svg'
import style from './Navbar.module.css'

export default function Navbar() {
  return <>
  <div className={`${style.bg}`}>
  <nav className={` navbar navbar-expand-lg bg-body-tertiary`}>
  <div className="container-fluid">
   <Link className="navbar-brand text-white " to="#">
   <img
        src={img1}
        alt="Logo"
        style={{ height: "30px", marginRight: "10px" }}
      /> <span className='text-warning'>FILM</span>BEAM</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
         <Link className="nav-link btn btn-outline-primary me-3 text-white" aria-current="page" to="">Home</Link>
        </li>
        <li className="nav-item">
         <Link className="nav-link text-white btn btn-outline-primary me-3" to="">About</Link>
        </li>
         <li className="nav-item">
         <Link className="nav-link text-white btn btn-outline-primary me-3" to="">Movies</Link>
        </li>
          <li className="nav-item">
         <Link className="nav-link text-white btn btn-outline-primary me-3"  to="">Card</Link>
        </li>
        
        
      </ul>
      <form className="d-flex " role="search">
        <input className="form-control me-2 " type="search" placeholder="Search " aria-label="Search" color='white' />
        <button className="btn btn-primary" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
</div>

  </>
}
