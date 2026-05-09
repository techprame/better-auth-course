"use client";
import { Button } from "./ui/button";
import { signOut, useSession } from "@/lib/auth-client";
import { redirect } from "next/navigation";

const Navbar = () => {
  const { data: session, isPending } = useSession();

  const logoutHandler = async (e: any) => {
    e.preventDefault();

    await signOut({
      fetchOptions: {
        onSuccess: () => {
          redirect("/auth/login");
        },
      },
    });
  };

  // WAIT until auth state loads
  if (isPending) {
    return null;
  }

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a href="/">Home</a>
            </li>

            {!session && (
              <>
                <li>
                  <a href="/auth/signup">Signup</a>
                </li>

                <li>
                  <a href="/auth/login">Login</a>
                </li>
              </>
            )}
            {session && (
              <>
                <li>
                  <a href="/dashboard">Dashboard</a>
                </li>

                <li>
                  <Button onClick={logoutHandler}>Logout</Button>
                </li>
              </>
            )}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">anvist</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <a href="/">Home</a>
          </li>

          {!session && (
            <>
              <li>
                <a href="/auth/signup">Signup</a>
              </li>

              <li>
                <a href="/auth/login">Login</a>
              </li>
            </>
          )}
          {session && (
            <>
              <li>
                <a href="/dashboard">Dashboard</a>
              </li>

              <li>
                <Button onClick={logoutHandler}>Logout</Button>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
