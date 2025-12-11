function addTask(tasks, task) {
    tasks.push(task);
    return tasks;
}

function listTasks(tasks) {
    console.log("Your Tasks:");
    tasks.forEach((task, index) => {
        console.log(`${index + 1}. ${task}`);
    });
}

module.exports = {
    addTask,
    listTasks
};