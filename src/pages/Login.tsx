import { useState } from "react";
import InputLabel from "../components/InputLabel";
import InputSubmit from "../components/InputSubmit";
import { Link } from "react-router-dom";

export default function LoginPage() {

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  return (
    <div className="bg-red-950/40 border-2 border-red-700 px-8 py-4 text-white rounded-lg shadow">
      
      <h2 
        className="
          text-2xl font-bold px-8 my-4 text-center
        "
        >Login your <span className="text-red-500">Account</span></h2>

        <form className="mt-4 flex flex-col gap-4">

          <InputLabel
            label="Email"
            type="email"
            value={email}
            setValue={setEmail}
            required
          />

          <InputLabel
            label="Password"
            type="password"
            value={password}
            setValue={setPassword}
            required
          />

          <InputSubmit
            label="Login"
          />

        </form>

        <p className="text-center mt-6 mb-2">
          No account? <Link to="/register" className="text-red-600 hover:underline cursor-pointer">Create one</Link>
        </p>

    </div>
  );
}