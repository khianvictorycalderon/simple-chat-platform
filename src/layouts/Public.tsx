import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <>

      {/* Background Image */}
      <div 
        style={{
          backgroundImage: "url('images/bg.jpg')"
        }}
        className="
          h-screen w-full fixed inset-0 bg-fixed bg-cover
        "
      />
      {/* Dark Cover */}
      <div
        className="
          h-screen w-full fixed inset-0 bg-neutral-950/60 z-50
        "
      />

      {/* Centered Content */}
      <main
        className="relative z-200 h-screen w-full flex items-center justify-center"
      >
        <Outlet/>
      </main>
    </>
  );
}