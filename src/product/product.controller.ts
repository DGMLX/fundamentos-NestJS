import { Controller, Get, Param, ParseBoolPipe, ParseIntPipe } from '@nestjs/common';

@Controller('product')
export class ProductController {

    @Get("/active/:status")
    getStatus(@Param("status", ParseBoolPipe) status:boolean){
        console.log(typeof status)
        return status
    }

    @Get("/:num")
    getProducts(@Param('num', ParseIntPipe) num :number){
        return num + 10
    }

    
}
