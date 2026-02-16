import NextAuth,{User}   from "next-auth";
import { JWT } from "next-auth/jwt";


declare module "next-auth" {
        interface User {
            user: {
                rol : string;
                name: string;
                email: string;
            };
            token: string;

        }
    interface Session {
        user: {
            rol : string;
            name: string;
            email: string;
        };
        
    }
}

declare module "next-auth/jwt" {
    interface JWT  extends User {
    //خليتو يورث من الUser
    

    }
}