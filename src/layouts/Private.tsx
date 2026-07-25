import { Outlet } from "react-router-dom";

export default function PrivateLayout() {
  return (
    <>
        <h2 className="text-2xl font-bold">Private Layout</h2>
        <Outlet/>
    </>
  );
}