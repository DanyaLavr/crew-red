import type React from "react";
import { useEffect, useState } from "react";
import css from "./SideMenu.module.css";

interface IItem {
  label: string;
  submenu?: { label: string }[];
}

interface IProps {
  items: IItem[];
  isOpen: boolean;
  handleClose: React.Dispatch<React.SetStateAction<boolean>>;
}

const SideMenu = ({ items, isOpen, handleClose }: IProps) => {
  const [isOpenSubmenu, setIsOpenSubmenu] = useState(false);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest(`.${css.sideMenu}`)) {
        handleClose(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClose]);

  if (!isOpen) return null;

  return (
    <div className={css.sideMenu}>
      <ul className={css.menu}>
        {items.map((elem, index) => (
          <li key={index}>
            <div className="">
              <p className={css.menuItem}>{elem.label}</p>
              {elem.submenu && (
                <button onClick={() => setIsOpenSubmenu((prev) => !prev)}>
                  Open Submenu
                </button>
              )}
            </div>

            {elem.submenu && isOpenSubmenu && (
              <ul
                className={`${css.submenu} ${
                  isOpenSubmenu ? css.openSubmenu : ""
                }`}
              >
                {elem.submenu.map((subItem, subIndex) => (
                  <li key={subIndex} className={css.submenuItem}>
                    {subItem.label}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SideMenu;
