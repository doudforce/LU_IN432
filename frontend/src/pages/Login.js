
import {useState} from 'react';
import axios from 'axios';
import '../App.css';
import {useNavigate} from 'react-router-dom';
import { jwtDecode } from "jwt-decode";



export default function Login(){
    const navigate = useNavigate();

    const [formData,setFormData] = useState({
        email:'',
        password:''
    });

    const [message , setMessage] = useState('');

    function handleChange(e){
        setFormData({...formData , [e.target.name]:e.target.value});
    }

    async function login(e){
        e.preventDefault();
        try{
            const response = await axios.post("http://localhost:3000/users/login",formData);
            if(response.status===200)
            {
                setMessage(response.headers.authorization);
                localStorage.setItem('token',response.headers.authorization);
                const token = response.headers.authorization;

                const decoded = jwtDecode(token);

                if(decoded.role === 'ADMIN')
                    navigate('/admin');
                else
                    navigate('/white');
            }
            else
                setMessage(response.statusText);


        }catch(err){
            setMessage('could not login '+err.message)
        }
    } 

    return (
    <div className="App">
      <header className="App-header">
        <h1> Login </h1>
        
        <form onSubmit={(e)=>login(e)}>

            Email: <input type='text' name='email' onChange={(e)=>handleChange(e)} required/><br/>
            Password: <input type='text' name='password' onChange={(e)=>handleChange(e)} required /><br/>
            <input type='submit' value='login'/>

        </form>

        <p>{message}</p>

      </header>
    </div>
  );

}