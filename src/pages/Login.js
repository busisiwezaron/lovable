import React from "react";
import { signInWithGoogle } from "../firebase";

const Login = () => (
  <div className="text-center mt-5">
    <h2 className="text-warning mb-4">Sign In to PopcornHub</h2>
    <button className="btn btn-danger" onClick={signInWithGoogle}>
      Sign In with Google
    </button>
  </div>
);
export default Login;
