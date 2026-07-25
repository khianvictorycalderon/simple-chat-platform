interface InputSubmitProps {
    label: string;
}

export default function InputSubmit({
    label
}: InputSubmitProps) {
  return (
    <input
        className="cursor-pointer w-full px-6 py-2 bg-red-600 hover:bg-red-500 transition duration-300 rounded"
        type="submit" 
        value={label}
    >
    </input>
  );
}