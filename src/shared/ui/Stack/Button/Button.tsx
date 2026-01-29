import type { ButtonHTMLAttributes, ReactNode } from 'react';
import cls from './Button.module.css';
import { classNames, type Mods } from '../../../lib/classNames/classNames.ts';


type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> ;

export interface ButtonUIProps extends ButtonProps {
  className?: string;
  children: ReactNode;
  onClick: () => void
}

export const Button = (props:ButtonUIProps)=>{
    const {
        className,
        children,
        onClick,
        ...otherProps
    } = props;

    const classes = [
        className,
    ];
    const mods: Mods = {
    };


    return (
        <button onClick={onClick} className={classNames(cls.Button, mods, classes)} {...otherProps}>
            {children}
        </button>
    );
};