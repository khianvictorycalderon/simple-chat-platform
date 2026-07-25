import { Link } from "react-router-dom";

export default function HomePage() {
  
  return (
    <div>
      <h2 className="text-white text-7xl font-extrabold text-center">Chat <span className="text-red-500">App</span></h2>
      <p className="mt-4 text-center text-red-200 text-lg">Sounds like <i>"shut up"</i>, but it's not.</p>

      <div className="flex flex-col lg:flex-row gap-4 items-center justify-center mt-4">

        {/* CTA buttons */}
        <Link 
          to="/login"
          className="cursor-pointer px-6 py-2 text-white bg-red-600 rounded-md hover:bg-red-500 transition duration-300 font-bold"
          >Get Started</Link>
        <Link 
          className="cursor-pointer px-6 py-2 text-red-600 border-2 border-red-600 rounded-md hover:bg-red-900/80 hover:text-red-100 transition duration-300 font-bold"
          to="/register"
          >Create Account</Link>
      </div>

    </div>
  );
}