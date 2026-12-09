import { useState } from "react";
import { loginStudent } from "../service/StudentApi";
import { connectSocket } from "../service/socket";
 
function Login() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try{
      const response = await loginStudent({
        email: email,
        password: password
      });
      localStorage.setItem("token", response.token);
      connectSocket(response.token);
      alert("Login successful");
    }catch(error){
      alert(error.response?.data?.message || error.message || "Login failed");
    }
  }
  return (
    <form onSubmit={handleLogin}>
      <h2>Student Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        required
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        required
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Login</button>
    </form>
  )
  }










// const Login = () => {
//   return (
//     <div>
//       <h1 className="text-xl font-bold justify-end">Login</h1>
//       <p className="text-gray-600 justify-end">Please enter your credentials to log in.</p>

//     </div>
//   )
// }

export default Login