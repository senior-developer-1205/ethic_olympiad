import React, { ReactNode, useState } from "react";

const DropdownItem: React.FC<{ label: string; onClick: () => void }> = ({
  label,
  onClick,
}) => (
  <button
    className="blue w-full text-center text-sm p-2 font-normal rounded-none"
    onClick={onClick}
  >
    {label}
  </button>
);

type DropdownMenuProps = {
  children: ReactNode;
};

const DropdownMenu: React.FC<DropdownMenuProps> = ({ children }) => (
  <div className="bg-light absolute top-full left-0 w-full mt-2 rounded-md overflow-hidden z-10">
    {children}
  </div>
);

const DropdownButton: React.FC<{
  label: string;
  onClick: () => void;
  isOpen: boolean;
}> = ({ label, onClick, isOpen }) => (
  <button
    className="blue w-full text-left flex items-center justify-between px-2 font-normal"
    onClick={onClick}
  >
    {label}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`h-6 w-6 stroke-current transition duration-200 ease-out ${
        !isOpen ? "rotate-[-90deg]" : ""
      }`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="black"
      strokeWidth={3}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </button>
);

export type DropdownItemProps = {
  id: any;
  name: string;
};

type DropdownProps = {
  dropdownMenu: DropdownItemProps[];
  label: string;
  onSelectItem: (item: DropdownItemProps) => void;
};

const Dropdown: React.FC<DropdownProps> = ({
  dropdownMenu,
  label,
  onSelectItem,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdown = () => setIsOpen(!isOpen);

  return (
    <div className="relative w-full max-w-[240px]">
      <DropdownButton label={label} onClick={toggleDropdown} isOpen={isOpen} />
      {isOpen && (
        <DropdownMenu>
          {dropdownMenu.map((item) => (
            <DropdownItem
              label={item.name}
              key={item.id}
              onClick={() => {
                onSelectItem(item);
                toggleDropdown();
              }}
            />
          ))}
        </DropdownMenu>
      )}
    </div>
  );
};

export default Dropdown;
