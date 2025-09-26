import React from "react";

export interface ButtonProps {
  className?: string;
  onClick?: () => void;
  text: string;
}

export const Button = ({ className, onClick, text }: ButtonProps) => {
  return (
    <button style={{background: 'green', color: 'white', padding: 10, borderRadius: 10}} className={`${className}`} onClick={onClick}>
      {text}
    </button>
  );
};
