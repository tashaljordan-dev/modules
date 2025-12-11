const fs = require("fs");

function saveTasks(filePath, tasks) {
    const contents = fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
}

function loadTasks(filePath) {
    if (!fs.existsSync(filePath)) {
        return [];
    }

    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data);
}

module.exports = {
    saveTasks,
    loadTasks
};

const path = require("path");
const taskManager = require("./taskManager");
const fileHandler = require("./fileHandler");

const filePath = path.join(__dirname, "tasks.json");

