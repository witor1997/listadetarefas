import React from "react";
import { useList } from "../context/userContext.jsx";

// componente memoizado de item simples
const ListItem = React.memo(function ListItem({ item, onRemove }) {
  return (
    <li>
      {item.name}
      <button style={{ marginLeft: "1rem" }} onClick={() => onRemove(item.id)}>
        X
      </button>
    </li>
  );
});

const List = () => {
  const { list, removeItem } = useList();
  
  return (
    <ul>
      {list.map((item) => (
        <ListItem key={item.id} item={item} onRemove={removeItem} />
      ))}
    </ul>
  );
};

export default React.memo(List);
