import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <>
        <h2 className="text-2xl font-bold">Public Layout</h2>
        <Outlet/>
    </>
  );
}