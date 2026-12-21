import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb+srv://saishchodankar16_db_user:5377Vln50mPD0apd@cluster0.xygmflr.mongodb.net/'
    )
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
