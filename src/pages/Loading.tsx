export default function LoadingPage() {
  return (
    <div 
      className="
        h-screen w-full
        flex justify-center items-center
        bg-neutral-950
      "
      >

      <div className="text-center">

        <div
          className="
            h-15 w-15
            border-8
            border-red-900/60
            border-t-red-500
            rounded-full
            animate-spin
            justify-self-center
          "
        ></div>

        <h2 className="mt-4 text-2xl font-semibold text-center text-white">Loading<span className="text-red-500">...</span></h2>

      </div>

    </div>
  );
}
