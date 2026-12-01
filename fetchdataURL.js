fetch("https://jsonplaceholder.typicode.com/todos")
.then(res => res.json())
.then(data => {
    let completedTasks = data.filter(task => task.completed === true);
    console.log(completedTasks);
})
.catch(err => console.log(err));