"use client";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    isLoading?: boolean;
    variant?: "primary" | "danger" | "ghost";
}



export default function Button({ children,
    isLoading = false,
    variant = "ghost",
    className, ...props
}: ButtonProps) {
    const variants = {
        primary: "bg-green-600 hover:bg-green-700",
        danger: "bg-red-600 hover:bg-red-700",
        ghost: "bg-zinc-800 hover:bg-zinc-700",
    };

    return (
        <button
            disabled={isLoading || props.disabled}
            className={`px-4 py-2 rounded-md text-white ${variants[variant]} ${className}`}
            {...props}
        >
            {isLoading ? "Carregando..." : children}
        </button>
    );
}