import type { HTMLInputTypeAttribute } from "react";

interface InputLabelProps {
    label: string;
    type: HTMLInputTypeAttribute;
    value: any;
    setValue: React.Dispatch<React.SetStateAction<any>>;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
}

export default function InputLabel({
    label, type, value, setValue, placeholder, required, disabled
}: InputLabelProps) {
  return (
    <div className="flex flex-col gap-2">
        <label>{label}:</label>
        <input 
            className="
                bg-red-900/60 rounded-md p-2 
                border border-red-600/80 outline-none 
                focus:ring-2 focus:ring-red-600 focus:bg-red-900/80
                disabled:cursor-not-allowed disabled:bg-red-800/80 disabled:text-neutral-400
            "
            type={type}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder || `Enter your ${label.charAt(0).toLowerCase()}${label.slice(1)}...`}
            required={required || false}
            disabled={disabled || false}
        />
    </div>
  );
}