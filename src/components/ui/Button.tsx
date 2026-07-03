
type ButtonProps = {
    text: string;
    className?: string;
    bgColor?: string;
    textColor?: string;
    size?: string;
    type?: "button" | "submit" | "reset";
};


export default function Button({text, bgColor, textColor, className, size, type}: ButtonProps) {

    const estiloBase = "self-center rounded-lg font-sora font-semibold no-underline cursor-pointer transition-all duration-200 hover:bg-purple-soft hover:-translate-y-px relative ";

    const colorButton = bgColor ? `bg-${bgColor}` : "bg-purple-bright";

    const colorText = textColor ? `text-${textColor}` : "text-white";

    const sizeButton = size === "small" ? "px-2 py-1 text-sm" : size === "large" ? "px-6 py-3 text-lg" : "px-4 py-2 text-base";

    const clasesFinales = `${estiloBase} ${className} ${sizeButton} ${colorButton} ${colorText} `

    return (
            <button type={type} className={clasesFinales}>{text}</button>
    )
}
      