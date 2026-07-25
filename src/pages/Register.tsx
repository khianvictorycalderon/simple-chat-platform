import { Link } from "react-router-dom";
import InputLabel from "../components/InputLabel";
import InputSubmit from "../components/InputSubmit";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../config/firebase";
import Feedback from "../components/Feedback";
import { doc, setDoc } from "firebase/firestore";

interface FeedbackProps {
  label: string;
  style: string;
}

export default function RegisterPage() {

  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");

  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [registerButtonLabel, setRegisterButtonLabel] = useState<string>("Create Account");
  const [feedback, setFeedback] = useState<FeedbackProps>({
    label: "",
    style: ""
  });

  const handleRegister = async(e: React.SubmitEvent) => {
    e.preventDefault(); // We don't want to refresh the page
    setIsRegistering(true);
    setRegisterButtonLabel("Creating Account...");

    try {

      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Account successfully created!");

      // Writes data to firestore
      await setDoc(doc(db, "users", result.user.uid), {
        firstName,
        lastName,
        email,
        createdAt: new Date()
      });

    } catch (e: any) {

      console.error(`Firebase error: ${String(e.message) || String(e)}`)
      setFeedback({
        label: String(e.message),
        style: "bg-red-800/40 border border-red-600 text-red-200"
      });

    } finally {
      setIsRegistering(false);
      setRegisterButtonLabel("Create Account");
    }

  }

  return (
    <div className="bg-red-950/40 border-2 border-red-700 px-8 py-4 text-white rounded-lg shadow">
      
      <h2 
        className="
          text-2xl font-bold px-8 my-4 text-center
        "
        >Create your <span className="text-red-500">Account</span></h2>

        <form onSubmit={handleRegister} className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">

          <InputLabel
            label="First Name"
            type="text"
            value={firstName}
            setValue={setFirstName}
            required
            disabled={isRegistering}
          />

          <InputLabel
            label="Last Name"
            type="text"
            value={lastName}
            setValue={setLastName}
            required
            disabled={isRegistering}
          />

          <InputLabel
            label="Email"
            type="email"
            value={email}
            setValue={setEmail}
            required
            disabled={isRegistering}
          />

          <InputLabel
            label="Password"
            type="password"
            value={password}
            setValue={setPassword}
            required
            disabled={isRegistering}
          />

          <InputLabel
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password..."
            value={confirmPassword}
            setValue={setConfirmPassword}
            required
            disabled={isRegistering}
          />

          {feedback.label && (
            <Feedback
              label={feedback.label}
              style={`${feedback.style} lg:col-span-2`}
            />
          )}

          <div className="w-full lg:col-span-2">
            <InputSubmit
              label={registerButtonLabel}
              disabled={isRegistering}
            />
          </div>

        </form>

        <p className="text-center mt-6 mb-2">
          Already have an account? <Link to="/login" className="text-red-600 hover:underline cursor-pointer">Login</Link>
        </p>

    </div>
  );
}