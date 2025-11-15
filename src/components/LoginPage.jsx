import { auth } from "../../firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async () => {
    event.preventDefault();
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        const navigate = useNavigate();

        useEffect(() => {
          const timer = setTimeout(() => {
            navigate("/");
          }, 1500);

          return () => clearTimeout(timer);
        }, [navigate]);
        // console.log(user);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // console.log(errorCode);
        // console.log(errorMessage);
      });
  };
  return (
    <>
      <>
        <div className="flex flex-col justify-center items-center h-screen gap-10">
          <div className="w-[350px] border-2 px-[50px] py-[60px] rounded-xl">
            <h2 className="text-2xl">Login to your account</h2>
            <br />
            <form className="flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="spongebob@gmail.com"
                  className="border-2 border-gray-100 rounded-xl px-3 py-2"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-3">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  className="border-2 border-gray-100 rounded-xl px-3 py-2"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                onClick={handleSignIn}
                className="border-gray-100 border-2 rounded-xl px-3 py-2"
              >
                Login
              </button>
            </form>
            <br />
            <br />
            <p>
              Don't have an account?{" "}
              <Link to="/signup" className="underline text-blue-600">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </>
    </>
  );
};

export default LoginPage;
