import Appname from "./component/Appname";
import Addtodo from "./component/Addtodo";
import "./App.css";
import Todoitems from "./component/Todoitems";
import Welcome from "./component/Welcome";
import { useState } from "react";
import { Todoiitems } from "./store/Todo-store";

function App() {
  const [todoitems, settodoitems] = useState([]);

  const newitem = (itemname, itemduedate) => {
    settodoitems((crrvalue) => [
      ...crrvalue,
      { name: itemname, duedate: itemduedate },
    ]);
  };

  const deleteitem = (todoitemname) => {
    settodoitems(todoitems.filter((item) => item.name !== todoitemname));
  };

  return (
    <Todoiitems.Provider value={{ todoitems, newitem, deleteitem }}>
      <center className="todo-container">
        <Appname />
        <Addtodo onnewwitem={newitem} />
        <Welcome Todoitems={todoitems} />
        <Todoitems todoitems={todoitems} ondeleteclick={deleteitem} />
      </center>
    </Todoiitems.Provider>
  );
}

export default App;
