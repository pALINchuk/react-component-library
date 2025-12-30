import { useEffect, useState } from "react";
import styles from "./Toast.module.css";
import { FaTimes, FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaExclamationTriangle } from "react-icons/fa";

const icons = {
    success: <FaCheckCircle />,
    error: <FaExclamationCircle />,
    info: <FaInfoCircle />,
    warning: <FaExclamationTriangle />,
}

export type ToastType = "success" | "error" | "info" | "warning"

export interface ToastProps {
    message: string
    type?: ToastType
    duration?: number
    onClose?: () => void
}

export const Toast = ({ message, type = "info", duration = 3000, onClose }: ToastProps) => {
    const [visible, setVisible] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => setVisible(false), duration)
        return () => clearTimeout(timer)
    }, [duration])

    useEffect(() => {
        if (!visible && onClose) onClose()
    }, [visible, onClose])

    if (!visible) return null

    return (
        <div className={`${styles.toast} ${styles[type]}`}>
            <div className={styles.icon}>
                {icons[type]}
            </div>
            <span className={styles.message}>{message}</span>
            <button className={styles.closeButton} onClick={() => setVisible(false)} aria-label="Close toast">
                <FaTimes />
            </button>
        </div>
    )
}
