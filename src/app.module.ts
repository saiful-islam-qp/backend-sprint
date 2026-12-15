import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HealthModule } from './health/health.module';
import { LoggerMiddleware } from './middlwares/logger/logger.middleware.js';
import { MyMiddleware } from './middlwares/my-middleware/mytest.middleware.js';
import { RequestMiddleware } from './middlwares/request/request.middleware.js';
import { PhotosModule } from './photos/photos.module';
import { User } from './users/entities/user.entity.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: Number(config.get('DB_PORT', 3307)),
        username: config.getOrThrow<string>('DB_USERNAME'),
        password: config.getOrThrow<string>('DB_PASSWORD'),
        database: config.getOrThrow<string>('DB_NAME'),
        entities: [User],
        synchronize: config.get('DB_SYNCHRONIZE') === 'true', // keep false in production
      }),
    }),
    UsersModule,
    PhotosModule,
    HealthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('users')
      .apply(RequestMiddleware)
      .forRoutes('photos')
      .apply(MyMiddleware)
      .forRoutes('*');
  }
}
