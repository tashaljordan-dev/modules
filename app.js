



// 1. Load existing tasks
let tasks = fileHandler.loadTasks(filePath);

// 2. Add tasks
taskManager.addTask(tasks, "Finish coding assignment");
taskManager.addTask(tasks, "Review pull requests");
taskManager.addTask(tasks, "Study Node.js modules");

// 3. List tasks
taskManager.listTasks(tasks);

// 4. Save tasks back to the file
fileHandler.saveTasks(filePath, tasks);