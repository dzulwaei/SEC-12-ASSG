const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "..", "data", "tasks.json");

async function loadTasks() {
	// TODO:
	// try read file, parse JSON, return array
	// if file not found or invalid -> return []
	try {
		const data = await fs.readFile(filePath, "utf-8");
		return JSON.parse(data);
	} catch {
		return [];
	}
}

async function saveTasks(tasks) {
	// TODO:
	// write tasks to file as JSON
	const dir = path.dirname(filePath);
	await fs.mkdir(dir, { recursive: true });
	await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
}

module.exports = { loadTasks, saveTasks };
