import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../components/logo.svg";

const inputCls =
  "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

const Authentication = () => {
  const [mode, setMode] = useState("signin");
  const isSignIn = mode === "signin";

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand side */}
      <div className="hidden flex-col justify-between bg-[#1c2333] p-10 text-white lg:flex">
        <img src={logo} alt="logo" className="h-8 w-auto self-start" />
        <div>
          <h2 className="text-2xl font-semibold leading-snug">Manage your business from one dashboard.</h2>
          <p className="mt-2 max-w-sm text-sm text-gray-400">
            Track sales, orders and customers in real time.
          </p>
        </div>
        <p className="text-xs text-gray-500">© 2026 TailAdmin</p>
      </div>

      {/* Form side */}
      <div className="flex items-center justify-center bg-gray-100 p-6">
        <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h1 className="text-lg font-semibold text-gray-900">{isSignIn ? "Sign in" : "Create account"}</h1>
          <p className="mb-5 text-xs text-gray-500">
            {isSignIn ? "Welcome back. Enter your details." : "Start your free account."}
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
            {!isSignIn && <input className={inputCls} placeholder="Full name" />}
            <input type="email" className={inputCls} placeholder="Email" />
            <input type="password" className={inputCls} placeholder="Password" />
            {!isSignIn && <input type="password" className={inputCls} placeholder="Confirm password" />}

            {isSignIn && (
              <div className="flex items-center justify-between text-xs text-gray-600">
                <label className="flex items-center gap-1.5"><input type="checkbox" /> Remember me</label>
                <a href="#forgot" className="text-blue-600">Forgot password?</a>
              </div>
            )}

            <Link
              to="/Layout"
              className="block w-full rounded-md bg-blue-600 py-2 text-center text-sm font-medium text-white hover:bg-blue-700"
            >
              {isSignIn ? "Sign in" : "Sign up"}
            </Link>
          </form>

          <p className="mt-4 text-center text-xs text-gray-600">
            {isSignIn ? "No account yet?" : "Already registered?"}{" "}
            <button onClick={() => setMode(isSignIn ? "signup" : "signin")} className="font-medium text-blue-600">
              {isSignIn ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Authentication;