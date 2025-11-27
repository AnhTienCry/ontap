/**
 * MINI PROJECT: Task Manager với Closure
 * Yêu cầu: Xây dựng Task Manager có các chức năng:
 * - Thêm task
 * - Sửa task
 * - Xóa task
 * - Đánh dấu hoàn thành
 * - Lọc task theo status
 */

// ===== CODE CỦA BẠN Ở ĐÂY =====
function createTaskManager() {
    // Private: array lưu tasks
    let tasks = [];
    let nextId = 1;
    
    return {
        // TODO: addTask(title, description) - return task object với id tự tăng
        addTask: function(title, description = "") {
            
        },
        
        // TODO: getTask(id) - return task theo id
        getTask: function(id) {
            
        },
        
        // TODO: updateTask(id, updates) - cập nhật task
        updateTask: function(id, updates) {
            
        },
        
        // TODO: deleteTask(id) - xóa task
        deleteTask: function(id) {
            
        },
        
        // TODO: toggleComplete(id) - đổi trạng thái completed
        toggleComplete: function(id) {
            
        },
        
        // TODO: getAllTasks() - return tất cả tasks
        getAllTasks: function() {
            
        },
        
        // TODO: getCompletedTasks() - return tasks đã hoàn thành
        getCompletedTasks: function() {
            
        },
        
        // TODO: getPendingTasks() - return tasks chưa hoàn thành
        getPendingTasks: function() {
            
        },
        
        // TODO: getStats() - return {total, completed, pending}
        getStats: function() {
            
        }
    };
}

// ===== TEST =====
console.log("========================================");
console.log("       TASK MANAGER TEST               ");
console.log("========================================");

const taskManager = createTaskManager();

// Test thêm task
console.log("\n--- Thêm tasks ---");
const task1 = taskManager.addTask("Learn JavaScript", "Study closures and OOP");
const task2 = taskManager.addTask("Build project", "Create task manager app");
const task3 = taskManager.addTask("Review code");

console.log("Task 1:", task1);
console.log("Task 2:", task2);

// Test lấy tất cả tasks
console.log("\n--- Tất cả tasks ---");
console.log(taskManager.getAllTasks());

// Test toggle complete
console.log("\n--- Toggle complete ---");
taskManager.toggleComplete(1);
console.log("Task 1 sau toggle:", taskManager.getTask(1));

// Test update
console.log("\n--- Update task ---");
taskManager.updateTask(2, { title: "Build awesome project" });
console.log("Task 2 sau update:", taskManager.getTask(2));

// Test filter
console.log("\n--- Filter tasks ---");
console.log("Completed:", taskManager.getCompletedTasks());
console.log("Pending:", taskManager.getPendingTasks());

// Test stats
console.log("\n--- Stats ---");
console.log(taskManager.getStats());

// Test delete
console.log("\n--- Delete task ---");
taskManager.deleteTask(3);
console.log("After delete:", taskManager.getAllTasks());
