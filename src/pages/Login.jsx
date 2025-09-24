
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InputIcon from '../components/InputIcon.jsx'

const EMAIL_RE = /^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/

export default function Login(){
  const navigate = useNavigate()
  const [form, setForm] = useState({ username:'', email:'', password:'', remember:true })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [showPass, setShowPass] = useState(false)

  useEffect(()=>{
    const auth = localStorage.getItem('auth') || sessionStorage.getItem('auth')
    if(auth) navigate('/home', { replace:true })
  }, [navigate])

  const validate = () => {
    const e = {}
    if(form.username.trim() !== 'emilys'){
      e.username = 'Username must be "emilys".'
    }
    if(!EMAIL_RE.test(form.email.trim())){
      e.email = 'Enter a valid email like example@gmail.com.'
    }
    if((form.password || '').length < 8){
      e.password = 'Password must be at least 8 characters.'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onChange = (k, v) => setForm(prev => ({...prev, [k]: v}))

  const onSubmit = async (ev) => {
    ev.preventDefault()
    if(!validate()) return
    setSubmitting(true)
    try{
      const res = await fetch('https://dummyjson.com/auth/login', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
          username: form.username.trim(),
          password: form.password,
          email: form.email.trim(),
          expiresInMins: 30
        })
      })
      if(!res.ok) throw new Error('Invalid credentials')
      const data = await res.json()
      const payload = JSON.stringify({ token: data.token, user: data })
      if(form.remember){
        localStorage.setItem('auth', payload)
      }else{
        sessionStorage.setItem('auth', payload)
      }
      navigate('/home')
    }catch(err){
      setErrors({ api: 'Login failed. Check credentials and try again.' })
    }finally{
      setSubmitting(false)
    }
  }

  const illustration = '/images/left%20illustration.svg'

  return (
    <div className="container">
      <div className="login-grid">
        <div className="illustration">
          <img src={illustration} alt="Login Illustration"/>
        </div>

        <div className="home-card card">
          <div style={{marginBottom:32}}>
            <div className="brand-title">Welcome to</div>
            <div className="brand-title"><span className="brand-accent">Unstop</span></div>
          </div>

          <button className="btn btn-outline" type="button" title="Login with Google">
            <img src="/images/google.svg" width="32" height="32" alt="Google"/>
            Login with Google
          </button>
          <div style={{height:16}}/>
          <button className="btn btn-outline" type="button" title="Login with Facebook">
            <img src="/images/facebook.svg" width="32" height="32" alt="Facebook"/>
            Login with Facebook
          </button>

          <div className="divider"><span>OR</span></div>

          <form className="form" onSubmit={onSubmit} noValidate>
          <div className={"input has-label " + (errors.username ? 'invalid' : '')}>
  <InputIcon src="/images/account.svg" alt="Account" />
  <input
    placeholder="username"
    value={form.username}
    onChange={e => onChange('username', e.target.value)}
    inputMode="text"
    name="username"
    autoComplete="username"
  />
  <label className="float-label">User name</label>
</div>


<div className={"input has-label " + (errors.email ? 'invalid' : '')}>
  <InputIcon src="/images/mail.svg" alt="Email" />
  <input
    placeholder="username@gmail.com"
    value={form.email}
    onChange={e => onChange('email', e.target.value)}
    inputMode="email"
    name="email"
    autoComplete="email"
  />
  <label className="float-label">Email</label>
</div>

<div className={`input has-label ${errors.password ? 'invalid' : ''}`}>
  <InputIcon src="/images/key.svg" alt="Password"/>
  <input
    type={showPass ? 'text' : 'password'}
    placeholder="••••••••"
    value={form.password}
    onChange={e=>onChange('password', e.target.value)}
    name="password"
    autoComplete="current-password"
    minLength={8}
  />
  {/* floating label */}
  <label className="float-label">Password</label>

  {/* eye toggle */}
  <button
    type="button"
    onClick={()=>setShowPass(s=>!s)}
    title={showPass ? 'Hide' : 'Show'}
    style={{
      border:'none', background:'transparent', cursor:'pointer',
      position:'absolute', right:10, top:'50%', transform:'translateY(-50%)',
      padding:4, display:'flex', alignItems:'center'
    }}
  >
    <img src="/images/eye.svg" width="18" height="18" alt="Toggle password"/>
  </button>
</div>
{errors.password && <div className="error">{errors.password}</div>}

            {errors.api && <div className="error">{errors.api}</div>}

            <div className="form-footer">
              <label className="row" style={{gap:8}}>
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={e=>onChange('remember', e.target.checked)}
                />
                Remember me
              </label>
              <a href="#" onClick={(e) => e.preventDefault()} className="small">
              <span style={{ color: "#6358DC" }}>Forgot Password?</span>
              </a>
            </div>
            <button className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Logging in…' : 'Login'}
            </button>

            <div className="center small" style={{marginTop:22}}>
              Don&apos;t have an account? <span style={{width:6}}/> <a href="#" onClick={(e)=>e.preventDefault()}>Register</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
