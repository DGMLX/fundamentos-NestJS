import { Module } from '@nestjs/common';
import { TareasModule } from './tareas/tareas.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProductController } from './product/product.controller';
import { ProductService } from './product/product.service';
import { ProductModule } from './product/product.module';


@Module({
  imports: [TareasModule, AuthModule, UsersModule, ProductModule],
  controllers: [ProductController],
  providers: [ProductService],

})
export class AppModule {}
