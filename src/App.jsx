import React from 'react'
const App = () => {
return (
  <div className='login-container'>
  <h2 className='form-title'>Log in with</h2>
<div className='social-login'>


<button className="social-button">
  <img src="Google.png" alt="Google" className='social-icon' />
  Google
</button>


<button className="social-button">
  <img src="Appl.png" alt="Appl" className='social-icon' />
  Apple
</button>

</div>

<p className='separator'><span>or</span></p>


<form action="#" className="login-form">
  <div className='input-wrapper'>
<input type="email" placeholder='Email address' 
className="input-field" required />
<i className="material-symbols-rounded">mail</i>

  </div>

  <div className='input-wrapper'>
<input type="password" placeholder='password' 
className="input-field" required />
<i className="material-symbols-rounded" ><img src="lock1.svg" alt="" /> </i>
</div>

<a href="#" className='forgot-pass-link'>forgot password?</a>

<button className='login-button'>log in</button>



</form>



<p className='signup-text'> Don&apos;t have an account? <a href="#">signup now</a></p>

</div>
)

}

export default App

