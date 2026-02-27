import { createContext, useState, useContext } from "react";

const UserContext = createContext();

export function useUser() {
  return useContext(UserContext);
}

export const UserProvider = ({ children }) => {
  const [list, setList] = useState([]);

  const addUser = (item) => setList([...list, item]);
  const removeItem = (id) => setList(list.filter((item) => item.id !== id));

  return (
    <UserContext.Provider value={{ list, setList, addUser, removeItem }}>
      {children}
    </UserContext.Provider>
  );
};

export const Listprovider = UserProvider;

export const useList = () => useContext(UserContext);