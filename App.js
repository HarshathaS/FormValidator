import React,{useState} from 'react';
import './styles.css';

function App (){
  
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    const[Errors,setErrors]=useState({});
    const[showErrors,setShowErrors]=useState(false);

    const validate=()=> {
      const errors=[];
      const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if(!email.trim()){
        errors.push("Email is required");
      }
      else if(!emailRegex.test(email)){
        errors.push("Invalid email found");
      }

      if(!password.trim()){
        errors.push("Password is required");
      }
      else if(password.length<6){
        errors.push("Password should be atleast 6 letters");
      }

      return errors;
    };
    
    const handleSubmit=(e) =>{
      e.preventDefault();
      const validates=validate();

      if(validates.length>0){
         setErrors(validates);
         setShowErrors(true);

         setTimeout(()=>{
          setShowErrors(false);
         },3000);
      }
      else{
        alert('Form submitted Successfully!');
        setEmail('');
        setPassword('');
      }
    };

    return(
    <div className='container'>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} noValidate>

        <div className='form-control'>
          <label>Email:</label>
          <input
             type='email'
             value={email}
             onChange={(e)=> setEmail(e.target.value)}
              autoComplete="off"
          />
         
        </div>
        <div className='form-control'>
          <label>Password:</label>
          <input 
            type='Password'
            value={password}
            onChange={(e)=> setPassword(e.target.value)}
            autoComplete="off"
          />
          
        </div>

        <button type='submit'>Submit</button>
      </form>
      {showErrors && (
        <div className="error-box">
          <h3>Form Errors:</h3>
          <ul>
            {Errors.map((err, index) => (
              <li key={index}>{err}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;