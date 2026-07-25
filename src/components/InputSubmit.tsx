interface InputSubmitProps {
    label: string;
    disabled?: boolean;
}

export default function InputSubmit({
    label, disabled
}: InputSubmitProps) {
  return (
    <input
        className="
          cursor-pointer w-full px-6 py-2 
          bg-red-600 hover:bg-red-500 
          transition duration-300 rounded
          disabled:cursor-not-allowed disabled:bg-red-800/80 disabled:text-neutral-400
        "
        type="submit" 
        value={label}
        disabled={disabled || false}
    >
    </input>
  );
}