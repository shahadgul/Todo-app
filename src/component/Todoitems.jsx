import { useContext } from "react";
import { Todoiitems } from "../store/Todo-store";
import Todoitem from "./Todoitem";
const Todoitems = ({ todoitems, ondeleteclick }) => {
  const todoitemcontext = useContext(Todoiitems);
  return (
    <div className="item-container">
      {todoitems.map((item) => (
        <Todoitem
          key={item.name}
          tododate={item.duedate}
          todoname={item.name}
          ondeleteclick={ondeleteclick}
        />
      ))}
    </div>
  );
};
export default Todoitems;
