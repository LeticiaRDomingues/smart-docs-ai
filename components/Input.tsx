"use client";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export default function Input({ label, id, className = "", ...props }: InputProps) {
    return (
        <div className="flex flex-col gap-2">
            {label && (
                <label htmlFor={id} className="font-medium">
                    {label}
                </label>
            )}

            <input
                id={id}
                className={`px-4 py-2 border rounded-md bg-black text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
                {...props}
            />
        </div>
    );
}