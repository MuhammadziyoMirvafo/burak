import { T } from "../libs/types/common";
import { type Request, type Response } from 'express';
import MemberService from "../models/Member.service";  // membercontroller va servicecontroller uchun xizmat qiladi 

const restaurantController: T = {};
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        res.send("Home Page 🍕🍳");
    } catch (err) {
        console.log("ERROR > goHome:", err);
    }
};

restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        res.send("Login Page 🥐🍬🍫");
    } catch (err) {
        console.log("ERROR > getLogin:", err);
    }
};

restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        res.send("Signup Page 🍽️🍒☕");
    } catch (err) {
        console.log("ERROR > getSignup:", err);
    }
};

export default restaurantController;