import React from "react"
import './Login.css'
const LoginDemo=() => {

    return (
        <>
        <center>
         <div class="Login-card">
        <div class="logo-icon">➔</div>
        
        <h2>Sign in with email</h2>
        <p></p>
        <form action="#">
            <div class="input-group">
                <span class="icon">✉️</span>
                <input type="email" placeholder="Email" required/>
            </div>
           
            
            <div class="input-group">
                <span class="icon"></span>
                <input type="password" placeholder="Password" required/>
                <span class="icon-right"></span>
            </div>
            <a href="#" className="forgot-password">Forgot password?</a>

            <button type="submit" className="submit-btn">Get Started</button>
        </form>

        <div className="divider">
            <span>Or sign in with</span>
        </div>

        <div class="social-login">
            <button class="social-btn">G</button>
            <button class="social-btn">f</button>
            <button class="social-btn"></button>
        </div>
    </div>
    </center>
    </>

    )

}
export default LoginDemo;

    

        
