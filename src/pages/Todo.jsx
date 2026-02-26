// // import React from 'react'
// // import { Button, Input } from "@material-tailwind/react";

// // const Todo = () => {
// //   return (
// //     <div>
// //       <div>
// //       <form className="w-1/3 m-auto mt-32 flex items-center">
// //         <Input label="Username" />
// //       <Button className=' ml-2 w-36'>Add todo</Button>
// //       </form>
// //     </div>
// //     </div>
// //   )
// // }   

// // export default Todo

// import React, { useState } from 'react'
// import { Button, Input } from "@material-tailwind/react";

// const Todo = () => {
//   const [text, setText] = useState("");
//   const [list, setList] = useState([]);

//   const addTodo = (e) => {
//     e.preventDefault();
//   if (!text) return;


//     setList([...list, text]);
//     setText("");
//   };

//   return (
//     <div>
//       <form 
//         className="w-1/3 m-auto mt-32 flex items-center"
//         onSubmit={addTodo}
//       >
//         <Input 
//           label="Todo" 
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//         />

//         <Button className="ml-2 w-36" type="submit">
//           Add todo
//         </Button>
//       </form>
//       <div className="w-1/3 m-auto mt-5">
//         {list.map((item, index) => (
//           <p key={index}>{item}</p>
            // <button onClick={() => deleteTodo(index)}>
            //   del
            // </button>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Todo;


import React, { useState } from 'react'
import { Button, Input } from "@material-tailwind/react";
import { toast } from 'react-toastify';

const Todo = () => {
  const [text, setText] = useState("");
  const [list, setList] = useState([]);

  const addTodo = (e) => {
    e.preventDefault();
    if (!text) return;

    setList([...list, text]);
    setText("");
    toast.success("Todo added successfully")
  };

  const deleteTodo = (index) => {
    const newList = [];
for (let i in list) if (i != index) newList.push(list[i]);

    setList(newList);
    toast.success("Todo deleted successfully")
  };

  return (
    <div>
      <form 
        className="w-1/3 m-auto mt-32 flex items-center"
        onSubmit={addTodo}
      >
        <Input 
          label="Todo"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <Button className="ml-2 w-36" type="submit">
          Add todo
        </Button>    
      </form>
      <div className="w-1/3 m-auto mt-5">
        {list.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <p>{item}</p>
            <button onClick={() => deleteTodo(index)}>del</button>
          </div>
        ))}
      </div>
    </div>
  );
};  

export default Todo;
