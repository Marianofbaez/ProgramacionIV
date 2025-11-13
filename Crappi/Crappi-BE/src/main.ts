import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { GlobalExceptionFilter } from "./core/http/GlobalExceptionFilter";
import { AppModule } from "./app.module";
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.enableCors({
        origin: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        credentials: true,
    });
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    app.useGlobalFilters(new GlobalExceptionFilter());
    await app.listen(process.env.PORT || 3000);
    const url = await app.getUrl();
    console.log(`Running at ${url}`);
}
bootstrap();
