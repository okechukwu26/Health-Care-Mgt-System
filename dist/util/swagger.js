import swaggerJSDoc from "swagger-jsdoc";
import { version } from "../../package.json";
import swaggerUI from "swagger-ui-express";
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Healthcare Mgt System API Swagger Doc",
            version,
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: ["./src/**/**/*.routes.ts"],
};
const swaggerSpec = swaggerJSDoc(options);
export function swaggerDocs(app, port) {
    app.use("/swagger", swaggerUI.serve, swaggerUI.setup(swaggerSpec));
    app.get("docs.json", (req, res) => {
        res.setHeader("Content-Type", "application/json");
        res.send(swaggerSpec);
    });
    console.log(`Swagger Doc is available at ${process.env.API_DOMAIN ?? `http://localhost:${port}`}/swagger`);
}
//# sourceMappingURL=swagger.js.map