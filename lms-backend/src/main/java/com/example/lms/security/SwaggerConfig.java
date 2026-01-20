package com.example.lms.security;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import io.swagger.v3.oas.models.servers.Server;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class SwaggerConfig {

    public static final String SECURITY_SCHEME_NAME = "BearerAuth";

    @Bean
    public OpenAPI customOpenAPI() {

        return new OpenAPI()
                .info(new Info()
                        .title("📌 Learning Management System API")
                        .version("🚀 Gen-Z 2.0 - Stable Release")
                        .description("""
                                ## 🔧 API Overview  
                                Welcome to the official documentation of **Learning Management System Backend System**.

                                ### Features:
                                - 🔐 JWT Based Authentication  
                                - 👥 User & Role Management  
                                - 🛡 Permission-based Access Control  
                                - 🎓 Courses & Enroll & Assignment & certificate 
                                - 🎓 Monitoring Instrutor for Student Assingmnet Progressing and Performance
                                - 🛠 Modular API Architecture  

                                ---
                                ### 📞 Support Contact
                                - 👤 Developer: *Anbarasan Kumar*  
                                - 📧 Email: **anbarasanpno18@gmail.com**  
                                - 🌍 GitHub: `github.com/AnbarasanKumar`

                                ---
                   
                                """)
                        .contact(new Contact()
                                .name("Anbarasan Kumar")
                                .email("anbarasanpno18@gmail.com")
                                .url("https://github.com/AnbarasanKumar"))
                        .license(new License()
                                .name("MIT License")
                                .url("https://opensource.org/licenses/MIT"))
                )
                .servers(List.of(
                        new Server().url("http://localhost:8080").description("Local Development Server"),
                        new Server().url("https://api.itenzcrm.com").description("Production Server")
                ))
                .addSecurityItem(new SecurityRequirement().addList(SECURITY_SCHEME_NAME))
                .components(new Components()
                        .addSecuritySchemes(SECURITY_SCHEME_NAME,
                                new SecurityScheme()
                                        .name(SECURITY_SCHEME_NAME)
                                        .type(SecurityScheme.Type.HTTP)
                                        .scheme("bearer")
                                        .bearerFormat("JWT")
                        )
                );
    }

    
}

