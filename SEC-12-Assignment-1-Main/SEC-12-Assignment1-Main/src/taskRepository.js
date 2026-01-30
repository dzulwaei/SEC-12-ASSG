const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "..", "data", "tasks.json");

// TODO:
	// try read file, parse JSON, return array
	// if file not found or invalid -> return []
	
async function loadTasks() {
	
	try {
		const data = await fs.readFile(filePath, "utf-8");
		return JSON.parse(data);
	} catch {
		return [];
	}
}

// TODO:
	// write tasks to file as JSON

async function saveTasks(tasks) {
	
	const dir = path.dirname(filePath);
	await fs.mkdir(dir, { recursive: true });
	await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
}

module.exports = { loadTasks, saveTasks };
