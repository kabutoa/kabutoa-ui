import { default as React } from 'react';
interface ButtonProps {
    onClick?: () => void;
    children: React.ReactNode;
    disabled?: boolean;
}
declare const Button: React.FC<ButtonProps>;
export default Button;
