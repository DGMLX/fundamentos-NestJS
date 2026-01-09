import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { TareasService } from './tareas.service';
import { CreateTaskDto } from './dto/create-task.dto';

@Controller()
export class TareasController {
    
    constructor(private tareasService:TareasService){
       
    }

    @Get("/tareas")
    getAllTasks(@Query() query:any){
        return this.tareasService.getTasks()
    }

      @Get("/tareas/notfound")
    @HttpCode(404)
    notFoundPage(){
        return "404 not found"
    }



    @Get("/tareas/:id")
    getTask(@Param("id") id:string){
        return this.tareasService.getTask(parseInt(id))
    }
    
    @Post("/tareas")
    createTask(@Body() task:CreateTaskDto){
        return this.tareasService.createTask(task)
    }

    @Put("/tareas")
    updateTask(){
        return this.tareasService.updateTask()
    }

    @Delete("/tareas")
    deleteTask(){
        return this.tareasService.deleteTask()
    }

    @Patch("/tareas")
    updateStatusTask(){
        return this.tareasService.updateStatusTask()
    }

  

}
