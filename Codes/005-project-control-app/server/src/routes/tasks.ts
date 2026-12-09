import { Router } from "express";
import TaskController from "../controller/tasks.js";

const taskRouter = Router()
const taskController = new TaskController();

const endpoint = '/api/tasks'

// Create: POST
taskRouter.post(endpoint, taskController.create)

// Get all: GET
taskRouter.get(endpoint, taskController.getAll)

// Get by id
taskRouter.get(`${endpoint}/:id`, taskController.getById) 

// Update: PUT/PATCH
taskRouter.put(endpoint, taskController.update)
taskRouter.patch(endpoint, taskController.update)

// Delete: DELETE
taskRouter.delete(endpoint, taskController.delete)

// Update status
taskRouter.patch(`${endpoint}/status`, taskController.updateStatus)

export { taskRouter }