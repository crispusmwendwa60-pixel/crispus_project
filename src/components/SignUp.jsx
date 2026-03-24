import axios from 'axios'
import { useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
const SignUp = () => {
    // hooks
    const [username,setUsername]=useState("")
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [phone,setPhone]=useState("")
    //
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")
    //function to handle submission of data
    const submit = async(e) =>{
        e.preventDefault()
        //update loading hook with a message
        setLoading("please wait as we upload your data")
        try {
            //put updated hooks in data variables
            const data = new FormData()//create a new formdata object
            data.append('username', username)
            data.append('email', email)
            data.append('password', password)
            data.append('phone', phone)
            //send the data to backend Api
            const response = await axios.post("https://crispustwiga.alwaysdata.net/api/signup",data)
            //after the data has been posted reset the loading hook to be empty
            setLoading("")
            //update the success hook with a message
            setSuccess(response.data.success)
            //reset the input fields
            setUsername("")
            setEmail("")
            setPassword("")
            setPhone("")
        } catch (error) {
            //set the loading hook to be empty
            setLoading("")
            //catch the error
            setError(error.message)
            
        }
    }
    return (
        <div className="row d-flex justify-content-center mt-4">
            <div className="col-md-6 card shadow">
                {loading}
                {success}
                {error}
                <h1 className="display-6 fw-bold text-center">sign up</h1>
                <form onSubmit={submit}>
                    <input type="text" placeholder='Enter your Username' className='form-control'
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    /><br />
                    {username}
                    <input type="email" placeholder='Enter your Email'
                    className='form-control'
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    /><br />
                    {email}
                    <input type="password" placeholder='Enter your Password'
                    className='form-control'
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    /><br />
                    {password}
                    <input type="text" placeholder='Enter Phone number'
                    className='form-control'
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    /><br />
                    {phone}
                    <div className="d-flex justify-content-center">
                        <button type='submit' className="btn btn-primary" >Sign up</button>
                    </div>
                </form><br />
                <p>Already have an account? <Link to='/signin'>sign in</Link></p>
            </div>
        </div>
    )
}

export default SignUp