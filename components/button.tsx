"use client";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    isLoading?: boolean;
}

export default function Button({ children, isLoading = false, className, ...props }: ButtonProps) {
    return (
        <button
            disabled={isLoading || props.disabled}
            className={`px-4 py-2 rounded-md bg-gray-800 text-white ${className}`}
            {...props}
        >
            {isLoading ? "Carregando..." : children}
        </button>
    );
}