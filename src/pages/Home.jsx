
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home(){
  const navigate = useNavigate()
  const [auth, setAuth] = useState(null)

  useEffect(()=>{
    const raw = localStorage.getItem('auth') || sessionStorage.getItem('auth')
    setAuth(raw? JSON.parse(raw): null)
  }, [])

  const logout = () => {
    localStorage.removeItem('auth')
    sessionStorage.removeItem('auth')
    navigate('/auth/login', { replace:true })
  }

  return (
    <div className="container">
      <div style={{textAlign:'center', marginTop:60}}>
        <div className="brand-title">Welcome to</div>
        <div className="brand-title"><span className="brand-accent">Unstop</span></div>
      </div>

      <div className="card profile-card">
        <img src="/images/emily.svg" alt="profile" />
        <h3>{auth?.user?.firstName} {auth?.user?.lastName}</h3>
        <p>{auth?.user?.email || 'example@gmail.com'}</p>
        <p className="small">{auth?.user?.gender || 'Female'}</p>
        <div style={{display:'flex',justifyContent:'center',marginTop:12}}>
          <button className="btn btn-primary" onClick={logout}>Logout</button>
        </div>
      </div>
    </div>
  )
}
