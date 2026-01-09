import { Controller, Get, Query, Req,Res } from '@nestjs/common';
import {Request,Response} from "express"
import { ValidateUserPipe } from './pipes/validate-user/validate-user.pipe';

@Controller('users')
export class UsersController {

    // EN CASO DE NECESITAR USAR SINTAXIS DE EXPRESS 

    // @Get()
    // getUsers(@Req() request: Request, @Res() response: Response){
    //     console.log(request.url)
    //     response.status(200).json({
    //         message:"Hola mundo"
    //     })
    // }

    @Get()
    getUsers():string{
        return "obteniendo usuarios"
    }

    @Get("greet")
    greet(@Query(ValidateUserPipe) query:{name:string,age:number}){
        console.log(typeof query.name)
        console.log(typeof query.age)
        return `Hola ${query.name} tienes ${query.age} años`
    }
}
