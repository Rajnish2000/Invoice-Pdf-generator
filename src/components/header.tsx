import { Disclosure, DisclosurePanel } from "@headlessui/react";
import logo from "../assets/logo.svg";
import { Link } from "react-router-dom";

const Header = ({ pathname }: { pathname: string }) => {
  let buttonText = "";
  console.log(pathname);
  if (pathname === "/") {
    buttonText = "login";
  } else if (pathname === "/login") {
    buttonText = "Connecting People with Technology";
  } else if (pathname === "/dashboard") {
    buttonText = "Logout";
  }
  const handleOnclick = () => {
    if (pathname === "/dashboard") {
      localStorage.removeItem("token");
    }
  };
  return (
    <Disclosure as="nav" className="bg-gray-950 sticky top-0">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="w-full flex flex-1 items-center justify-around sm:items-stretch sm:justify-between">
            <div className="flex shrink-0 items-center">
              <img alt="Your Company" src={logo} className="h-10 w-auto" />
              <h5 className="ml-2 text-2xl text-white">Levitation</h5>
              <br />
              <h5 className="text-sm text-white ">&nbsp; Infotech</h5>
            </div>
            <div className="flex justify-center items-center sm:ml-6">
              <Link
                onClick={handleOnclick}
                to={
                  pathname == "/" ? "/login" : pathname == "/login" ? "/" : "/"
                }
                className="relative rounded-md px-4 py-2 items-center border-2  text-white hover:outline-2 hover:outline-offset-2"
              >
                {buttonText}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pt-2 pb-3"></div>
      </DisclosurePanel>
    </Disclosure>
  );
};

export default Header;
