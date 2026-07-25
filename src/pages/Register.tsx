import { Link } from "react-router-dom";
import InputLabel from "../components/InputLabel";
import InputSubmit from "../components/InputSubmit";
import { useState } from "react";

export default function RegisterPage() {

  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");

  return (
    <div className="bg-red-950/40 border-2 border-red-700 px-8 py-4 text-white rounded-lg shadow">
      
      <h2 
        className="
          text-2xl font-bold px-8 my-4 text-center
        "
        >Create your <span className="text-red-500">Account</span></h2>

        <form className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">

          <InputLabel
            label="First Name"
            type="text"
            value={firstName}
            setValue={setFirstName}
            required
          />

          <InputLabel
            label="Last Name"
            type="text"
            value={lastName}
            setValue={setLastName}
            required
          />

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

          <InputLabel
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password..."
            value={confirmPassword}
            setValue={setConfirmPassword}
            required
          />

          <div className="w-full lg:col-span-2">
            <InputSubmit
              label="Create Account"
            />
          </div>

        </form>

        <p className="text-center mt-6 mb-2">
          Already have an account? <Link to="/login" className="text-red-600 hover:underline cursor-pointer">Login</Link>
        </p>

    </div>
  );
}