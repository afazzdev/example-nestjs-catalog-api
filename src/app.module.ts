import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ItemModule } from './item/item.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoryModule } from './category/category.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      autoLoadEntities: true,
      synchronize: true, // should be false in production
      database: 'catalog.db',
    }),
    ItemModule,
    CategoryModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
