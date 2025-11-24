import { Injectable } from "@nestjs/common";


@Injectable()


export class AuthService {
    // constructor(private prisma) {}

    login() {
        return { msg: 'login route' };
    }

    signup() {
        return { msg: 'signup route' };
    }
}

