const { loadTasks, saveTasks } = require("./taskRepository");

const ALLOWED_PRIORITIES = ["low", "medium", "high"];

function normalizePriority(priority) {
	const p = String(priority || "medium").toLowerCase();
	if (!ALLOWED_PRIORITIES.includes(p)) {
		throw new Error('Invalid priority. Use: "low", "medium", "high".');
	}
	return p;
}

// TODO: return next id number (1,2,3...) based on existing tasks
	// Hint: find max id then +1

function getNextId(tasks) {
	
	if (tasks.length === 0) return 1;
	return Math.max(...tasks.map(t => t.id)) + 1;
}

// TODO:
	// 1) load tasks
	// 2) create new task object
	// 3) save updated tasks
	// 4) return the created task

	// Task shape:
	// { id, title, completed, priority, createdAt }

async function addTask(title, priority) {
	
	const tasks = await loadTasks();
	const newTask = {
		id: getNextId(tasks),
		title,
		completed: false,
		priority: normalizePriority(priority),
		createdAt: new Date().toISOString()
	};
	tasks.push(newTask);
	await saveTasks(tasks);
	return newTask;
}

/**
 * filter = { status: "all"|"completed"|"pending", priority: "low"|"medium"|"high"|null }
 */

// TODO:
	// 1) load tasks
	// 2) apply filtering if needed
	// 3) return filtered list sorted by id

async function listTasks(filter) {
	
	let tasks = await loadTasks();
	
	if (filter) {
		if (filter.status === "completed") {
			tasks = tasks.filter(t => t.completed);
		} else if (filter.status === "pending") {
			tasks = tasks.filter(t => !t.completed);
		}
		
		if (filter.priority) {
			tasks = tasks.filter(t => t.priority === filter.priority);
		}
	}
	
	return tasks.sort((a, b) => a.id - b.id);
}

// TODO:
	// 1) load tasks
	// 2) find task by id
	// 3) update completed=true (use map, do not mutate original object)
	// 4) save
	// 5) return updated task

async function markDone(id) {
	
	const tasks = await loadTasks();
	let updatedTask = null;
	
	const updatedTasks = tasks.map(t => {
		if (t.id === id) {
			updatedTask = { ...t, completed: true };
			return updatedTask;
		}
		return t;
	});
	
	if (updatedTask) {
		await saveTasks(updatedTasks);
	}
	
	return updatedTask;
}

// TODO:
	// 1) load tasks
	// 2) find task by id (so you can return it)
	// 3) filter it out
	// 4) save
	// 5) return removed task
	
async function deleteTask(id) {
	
	const tasks = await loadTasks();
	const removedTask = tasks.find(t => t.id === id);
	
	if (removedTask) {
		const filteredTasks = tasks.filter(t => t.id !== id);
		await saveTasks(filteredTasks);
	}
	
	return removedTask;
}

module.exports = { addTask, listTasks, markDone, deleteTask };
