"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const GlobalExceptionFilter_1 = require("./core/http/GlobalExceptionFilter");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
    app.useGlobalFilters(new GlobalExceptionFilter_1.GlobalExceptionFilter());
    await app.listen(process.env.PORT || 3000);
    const url = await app.getUrl();
    console.log(`Running at ${url}`);
}
bootstrap();
//# sourceMappingURL=main.js.map