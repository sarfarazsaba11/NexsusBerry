let todos = [
     {
    id: 1784218611490,
    text: 'buy milk',
    done: true,
    createdAt: '2026-07-16T16:16:51.490Z'
  },
  {
    id: 1784218611492,
    text: 'walk dog',
    done: true,
    createdAt: '2026-07-16T16:16:51.492Z'
  },
  {
    id: 1784218611492,
    text: 'make dinner',
    done: false,
    createdAt: '2026-07-16T16:16:51.492Z'
  },
  {
    id: 1784218611492,
    text: 'buy meat',
    done: false,
    createdAt: '2026-07-16T16:16:51.492Z'
  },
  {
    id: 1784218611492,
    text: 'water plant',
    done: false,
    createdAt: '2026-07-16T16:16:51.492Z'
  }
];


function filterByStatus(list, status) {
    if (status === "all") {
        return list;
    }

    if (status === "done") {
        return list.filter((t) => t.done !== false);
    }

    if (status === "active") {
        return list.filter((t) => t.done === false);
    }

    return list; // fallback for unknown status
}


let newtodos = filterByStatus(todos, "done")
console.log("filter done",newtodos)

newtodos = filterByStatus(todos, "all")
console.log("filter all",newtodos)

newtodos = filterByStatus(todos, "active")
console.log("filter active",newtodos)



