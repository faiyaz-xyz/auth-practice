import { auth } from "../../firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { Link, useNavigate, useRoutes } from "react-router-dom";

const SignUpPage = () => {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = async () => {
    event.preventDefault();
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        user.displayName = username;

        const navigate = useNavigate();

        setTimeout(() => {
          navigate("/login");
        }, 1500);
        console.log(user);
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
      <div className="flex flex-col justify-center items-center h-screen gap-10">
        <div className="w-[350px] border-2 px-[50px] py-[60px] rounded-xl">
          <h2 className="text-2xl">Create an account</h2>
          <br />
          <form className="flex flex-col gap-5">
            <div className="flex flex-col gap-3">
              <label htmlFor="usernmae">Username</label>
              <input
                type="text"
                id="username"
                placeholder="Spongebob Squarepants"
                className="border-2 border-gray-100 rounded-xl px-3 py-2"
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>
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
              onClick={handleSignUp}
              className="border-gray-100 border-2 rounded-xl px-3 py-2"
            >
              Sign Up
            </button>
          </form>
          <br />
          <br />
          <p>
            Already have an account?{" "}
            <Link to="/login" className="underline text-blue-600">
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default SignUpPage;
