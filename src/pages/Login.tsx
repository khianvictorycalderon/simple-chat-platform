import { useState } from "react";
import InputLabel from "../components/InputLabel";
import InputSubmit from "../components/InputSubmit";
import { Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";
import Feedback from "../components/Feedback";

interface FeedbackProps {
  label: string;
  style: string;
}

export default function LoginPage() {

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [loginButtonLabel, setLoginButtonLabel] = useState<string>("Login");
  const [feedback, setFeedback] = useState<FeedbackProps>({
    label: "",
    style: ""
  });

  const handleLogin = async(e: React.SubmitEvent) => {
    e.preventDefault() // We don't want to refresh the page
    setIsLoggingIn(true);
    setLoginButtonLabel("Logging in...");

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

    } catch (e: any) { 

      console.error(`Firebase error: ${String(e.message) || String(e)}`)
      setFeedback({
        label: String(e.message),
        style: "bg-red-800/40 border border-red-600 text-red-200"
      });

    } finally {
      setIsLoggingIn(false);
      setLoginButtonLabel("Login");
    }
  }

  return (
    <div className="bg-red-950/40 border-2 border-red-700 px-8 py-4 text-white rounded-lg shadow">
      
      <h2 
        className="
          text-2xl font-bold px-8 my-4 text-center
        "
        >Login your <span className="text-red-500">Account</span></h2>

        <form onSubmit={handleLogin} className="mt-4 flex flex-col gap-4">

          <InputLabel
            label="Email"
            type="email"
            value={email}
            setValue={setEmail}
            disabled={isLoggingIn}
            required
          />

          <InputLabel
            label="Password"
            type="password"
            value={password}
            setValue={setPassword}
            disabled={isLoggingIn}
            required
          />

          {feedback.label && (
            <Feedback
              label={feedback.label}
              style={`${feedback.style}`}
            />
          )}

          <InputSubmit
            label={loginButtonLabel}
            disabled={isLoggingIn}
          />

        </form>

        <p className="text-center mt-6 mb-2">
          No account? <Link to="/register" className="text-red-600 hover:underline cursor-pointer">Create one</Link>
        </p>

    </div>
  );
}