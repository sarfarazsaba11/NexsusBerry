let todos = [];

function addTodo(list, text) {
  const newTodo = {
    id: Date.now(),
    text,
    done: false,
    createdAt: new Date().toISOString(),
  };
  return [...list, newTodo];
}

function removeTodo(list, id) {
  return list.filter(t => t.id !== id);
}

function toggleTodo(list, id) {
  return list.map(t => t.id === id ? { ...t, done: !t.done } : t);
}

// function filterByStatus(list,status){
//     if(status === "all") {
//     return list
//     }
        
//     if(status === "done") {
//         return list.filter((t,id)=> t.done == true)
//     }
//     if(status === "active") {
//         return list.filter((t)=> t.done == false)
//     }
// }

// function filterByStatus(list, status) {
   

//     // if (status === "all") {
//     //     console.log("Returning all items");
//     //     return list;
//     // }

//     if (status === "done") 
//         console.log(list,"list done")
//       return list.filter((t) => t.done === true);
//     ;

        
    

//     if (status === "active") {
//       return list.filter((t) => {
//             return t.done === false;
//         });

       
//     }
// }

function filterByStatus(list, status) {
    if (status === "all") {
        return list;
    }

    if (status === "done") {
        return list.filter((t) => t.done === true);
    }

    if (status === "active") {
        return list.filter((t) => t.done === false);
    }

    return list; // fallback for unknown status
}
// Test chain
todos = addTodo(todos, 'buy milk');
todos = addTodo(todos, 'walk dog');
todos = addTodo(todos, "make dinner")
//console.log('after add:', todos);

todos = toggleTodo(todos, todos[0].id);
//console.log('after toggle:', todos);

todos = removeTodo(todos, todos[0].id);
//console.log('after remove:', todos);

todos = filterByStatus(todos, "all")
//console.log("filter all",todos)

todos = addTodo(todos, 'buy meat');
todos = addTodo(todos, 'water plant');
//console.log('after add:', todos);

//todos = toggleTodo(todos, todos[2].id);
//console.log('after toggle:', todos);

//todos = toggleTodo(todos, todos[3].id);
//console.log('after toggle:', todos);

//todos = filterByStatus(todos, "all")
//console.log("filter all",todos)

const newTodo =[]

newtodo = filterByStatus(todos, "done")
console.log("filter done",newTodo)

//todos = filterByStatus(todos, "active")
//console.log("filter active",todos)



