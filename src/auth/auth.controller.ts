import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { Request } from "express";

@Controller('auth')

export class AuthController {
    constructor(private authService: AuthService) {
        // this.authService = authService;
    }


    @Post('signin')
    login() {
        return this.authService.login();
    }
    
    
    @Post('signup')
    signup(@Body() dto: any) {
        console.log(dto);
        return this.authService.signup();
    }
}