import { useRef } from "react";
import { IoMdAddCircleOutline } from "react-icons/io";

function Addtodo({ onnewwitem }) {
  const todonameelement = useRef();
  const tododateelement = useRef();

  const handleaddbutton = (event) => {
    event.preventDefault();
    const todoname = todonameelement.current.value;
    const duedate = tododateelement.current.value;
    todonameelement.current.value = "";
    tododateelement.current.value = "";
    onnewwitem(todoname, duedate);
  };
  return (
    <div className="container text-center">
      <form className="row kg-row" onSubmit={handleaddbutton}>
        <div className="col-6">
          <input
            type="text"
            ref={todonameelement}
            placeholder="enter todo here"
          />
        </div>
        <div className="col-4">
          <input type="date" ref={tododateelement} />
        </div>
        <div className="col-2">
          <button type="submit" className="btn btn-success kg-button">
            <IoMdAddCircleOutline />
          </button>
        </div>
      </form>
    </div>
  );
}
export default Addtodo;
