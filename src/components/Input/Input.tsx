import React, { useState } from "react";
import styles from "./Input.module.css"
import { FaEye, FaEyeSlash, FaTimes } from "react-icons/fa"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    clearable?: boolean
}

export const Input = ({ type = "text", clearable = false, value: propValue, onChange, ...rest }: InputProps) => {
    const [showPassword, setShowPassword] = useState(false)
    const actualType = type === "password" ? (showPassword ? "text" : "password") : type
    const [value, setValue] = useState(propValue || "")

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value)
        onChange?.(e)
    }

    const clearInput = () => {
        setValue("")

        onChange?.({ target: { value: "" } } as any)
    }

    return (
        <div className={styles.inputWrapper}>
            <input
                type={actualType}
                value={value}
                onChange={handleChange}
                {...rest}
                className={styles.inputField}
            />
            {type === "password" && (
                <button
                    onClick={() => setShowPassword(!showPassword)}
                    className={styles.button}
                    aria-label="Toggle password visibility"
                >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
            )}

            {clearable && value && (
                <button
                    onClick={clearInput}
                    className={styles.button}
                    aria-label="Clear input"
                >
                    <FaTimes />
                </button>
            )}
        </div>
    )
}
