import axios from "axios"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
const SignIn = () => {
    //hooks
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate(); //For redirection to another Component
    //function to signin
    const signin = async(e) =>{
        e.preventDefault()
        //update the loading hook
        setLoading("please wait as we log  you in")
        //error handling
       try {
        //create a new form data object and append username and password
        const data  = new FormData()
        data.append("username", username)
        data.append("password", password)
        //connect to backed using our Api
        const response = await axios.post("https://crispustwiga.alwaysdata.net/api/signin", data) 
        //after successful log in clear the setloading hook
        setLoading("")
        //check if the response as returned a user
        if (response.data.user){
            //if user found, store the details in local storage
            localStorage.setItem("user", JSON.stringify(response.data.user))// changing the user object  into a string 
            //redirect to /getproducts components
            navigate("/")
            }
            else{
                //show an error message
                setError(response.data.message)
            }
    
       } catch (error) {
        setLoading("")
        setError(error.response.data.message)
        
       }
    }

    return (
        <div className="row d-flex justify-content-center mt-4">
            <div className="col-md-6 card shadow">
                <h1 className="display-6 fw-bold text-center">Sign In</h1>
                {loading}
                {error}

                <form onSubmit={signin}>
                    <input type="text" placeholder="Enter your Username"
                        className="form-control"
                        required 
                        value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    /> <br />
                    {username}

                  <div className="mb-3">
                    <input
                    type={showPassword ? "text" : "password"}
                    placeholder="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-control"
                    required
                     />
                     <span className="eye-btn"
                     onClick={() => setShowPassword(!showPassword)}
                     >
                        {showPassword ? "hide":"show"}
                     </span>

                  </div>
                    <div className="row d-flex justify-content-center p-2">
                        <button type='submit' className="btn btn-primary" >Sign in</button>
                    </div>
                    <p><i>Don't have an account? <Link to="/SignUp">Sign Up</Link> </i></p>
                </form>
            </div>
        </div>
    )
}

export default SignIn