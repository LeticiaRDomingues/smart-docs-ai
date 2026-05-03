interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
}

export default function Textarea({ label, id, className = "", ...props }: TextareaProps) {
    return (
        <div className="flex flex-col gap-2 mt-6">
            {label && (
                <label htmlFor={id} className="font-medium">
                    {label}
                </label>
            )}

            <textarea
                id={id}
                className={`px-4 py-3 border rounded-md bg-black text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
                {...props}
            />
        </div>
    );
}