import { Outlet } from "react-router-dom";

export default function PrivateLayout() {
  return (
    <div className="h-screen w-full bg-neutral-900">
      <Outlet/>
    </div>
  );
}
