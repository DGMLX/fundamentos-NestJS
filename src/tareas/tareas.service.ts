import { Injectable, NotFoundException } from "@nestjs/common";
import type { CreateTaskDto } from "./dto/create-task.dto";

@Injectable()
export class TareasService {

    private tasks : any[]= []

    getTasks(){
        return this.tasks
    }

    getTask(id:number){
        const tarea = this.tasks.filter(task=>task.id === id)
        if(tarea.length ===0){
            return new NotFoundException(`Tarea ${id} no encontrada`)
        }else{
            return tarea
        }
    }
    
    createTask(task:CreateTaskDto){
        this.tasks.push({
            ...task,
            id:this.tasks.length +1
        }
        )
        return task
    }


    updateTask(){
        return "actualizando tarea"
    }


    deleteTask(){
        return "Eliminando tarea"
    }

    updateStatusTask(){
        return "actualizando status de tarea"
    }
}