import { useState } from "react";
import styles from "./SidebarMenu.module.css";
import { FaChevronRight, FaChevronDown } from "react-icons/fa";

export interface MenuItem {
    id: string
    label: string
    link?: string
    children?: MenuItem[]
}

interface SidebarMenuProps {
    items: MenuItem[]
    isOpen: boolean
    onClose: () => void
}

export const SidebarMenu = ({ items, isOpen, onClose }: SidebarMenuProps) => {
    return (
        <>
            {isOpen && <div className={styles.overlay} onClick={onClose}></div>}

            <div className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
                <MenuList items={items} />
            </div>
        </>
    )
}

interface MenuListProps {
    items: MenuItem[]
}

const MenuList = ({ items }: MenuListProps) => {
    return (
        <ul className={styles.menuList}>
            {items.map((item) => (
                <MenuItemComponent key={item.id} item={item} />
            ))}
        </ul>
    )
}

interface MenuItemComponentProps {
    item: MenuItem
}

const MenuItemComponent = ({ item }: MenuItemComponentProps) => {
    const [open, setOpen] = useState(false)

    const hasChildren = item.children && item.children.length > 0

    return (
        <li>
            <div
                className={styles.menuItem}
                onClick={() => hasChildren && setOpen(!open)}
            >
                <span>{item.label}</span>
                {hasChildren && (open ? <FaChevronDown /> : <FaChevronRight />)}
            </div>

            {hasChildren && open && (
                <ul className={styles.subMenu}>
                    {item.children!.map((child) => (
                        <MenuItemComponent key={child.id} item={child} />
                    ))}
                </ul>
            )}
        </li>
    )
}