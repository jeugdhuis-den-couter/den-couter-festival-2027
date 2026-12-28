import React, { useState } from 'react';
import "./Sidebar.scss";
import { slide as Menu } from 'react-burger-menu';
import { menuItems } from "../Header/HeaderUtils";

const Sidebar = () => {
  const [isOpen, setOpen] = useState(false)

  const handleIsOpen = () => {
    setOpen(!isOpen)
  }
  const closeSideBar = () => {
    setOpen(false)
  }

  return (
    <Menu onOpen={handleIsOpen} onClose={closeSideBar} isOpen={isOpen} right className={"sidebar"}>
      {
        menuItems(true, closeSideBar, handleIsOpen)
      }
    </Menu>
  );
};

export default Sidebar;