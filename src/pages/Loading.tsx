export default function LoadingPage() {
  return (
    <div 
      className="
        h-screen w-full
        flex justify-center items-center
      "
      >

      <div className="text-center">

        <div
          className="
            h-15 w-15
            border-8
            border-neutral-600
            border-t-neutral-300
            rounded-full
            animate-spin
            justify-self-center
          "
        ></div>

        <h2 className="mt-4 text-2xl font-semibold text-center">Loading...</h2>

      </div>

    </div>
  );
}
