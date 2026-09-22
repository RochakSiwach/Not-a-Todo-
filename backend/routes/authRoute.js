const express = require("express");
const auth = express.Router();
const { check, validationResult } = require("express-validator");
const authSchema = require("../models/authSchema");
const bcrypt = require("bcrypt");

auth.post(
    "/api/auth/register",
    [
        check("username")
            .trim()
            .notEmpty()
            .withMessage("Username is required.")
            .bail()
            .isLength({ min: 3, max: 30 })
            .withMessage("Username must be between 3 and 30 characters.")
            .bail()
            .matches(/^[a-zA-Z0-9_]+$/)
            .withMessage(
                "Username can only contain letters, numbers and underscore."
            ),

        check("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required.")
            .bail()
            .isEmail()
            .withMessage("Invalid email address.")
            .bail()
            .normalizeEmail(),

        check("password")
            .trim()
            .notEmpty()
            .withMessage("Password is required.")
            .bail()
            .isLength({ min: 8 })
            .withMessage("Password must be at least 8 characters long.")
            .bail()
            .matches(/[A-Z]/)
            .withMessage(
                "Password must contain at least one uppercase character."
            )
            .bail()
            .matches(/[a-z]/)
            .withMessage(
                "Password must contain at least one lowercase character."
            )
            .bail()
            .matches(/[0-9]/)
            .withMessage("Password must contain at least one number.")
            .bail()
            .matches(/[!@#$%^&*()[\]';.,]/)
            .withMessage(
                "Password must contain at least one special symbol."
            ),

        check("confirmPassword")
            .notEmpty()
            .withMessage("Confirm password is required."),

        check("gender")
            .notEmpty()
            .withMessage("Gender is required.")
            .bail()
            .isIn(["male", "female", "other"])
            .withMessage("Invalid gender.")
    ],

    async (req, res) => {
        console.log(req.url, req.method);

        try {
            const errors = validationResult(req);

            if (!errors.isEmpty()) {
                return res.status(400).json({
                    success: false,
                    message: "Validation failed.",
                    errors: errors.array()
                });
            }

            const {
                username,
                email,
                password,
                confirmPassword,
                gender
            } = req.body;

            if (password !== confirmPassword) {
                return res.status(400).json({
                    success: false,
                    message: "Password and confirm password do not match."
                });
            }

            const checkingUser = await authSchema.findOne({
                email: email
            });

            if (checkingUser) {
                return res.status(409).json({
                    success: false,
                    message: "Email already exists."
                });
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const user = new authSchema({
                username,
                email,
                password: hashedPassword,
                gender
            });

            await user.save();

            return res.status(201).json({
                success: true,
                message: "Account created successfully."
            });

        } catch (error) {
            console.error("Registration Error:", error);

            return res.status(500).json({
                success: false,
                message: "Internal Server Error."
            });
        }


    }
);


auth.post(
    '/api/auth/login', 
    [

        check("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required.")
            .bail()
            .isEmail()
            .withMessage("Invalid email address.")
            .bail()
            .normalizeEmail(),

        check("password")
            .trim()
            .notEmpty()
            .withMessage("Password is required.")
            .bail()
            .isLength({ min: 8 })
            .withMessage("Password must be at least 8 characters long.")
            .bail()
            .matches(/[A-Z]/)
            .withMessage(
                "Password must contain at least one uppercase character."
            )
            .bail()
            .matches(/[a-z]/)
            .withMessage(
                "Password must contain at least one lowercase character."
            )
            .bail()
            .matches(/[0-9]/)
            .withMessage("Password must contain at least one number.")
            .bail()
            .matches(/[!@#$%^&*()[\]';.,]/)
            .withMessage(
                "Password must contain at least one special symbol."
            ),
    ], 
    async (req,res) => {
        try {

            const errors = validationResult(req);

            if(!errors.isEmpty()){
                return res.status(400).json({
                    success : false,
                    message : "Validation failed",
                    errors : errors.array()
                })
            }

            const {email, password } = req.body

            const user = await authSchema.findOne({
                email : email
            })

            if(!user){
                return res.status(401).json({
                    success : false,
                    message : "Invalid username or password."
                })
            }

            const isPasswordCorrect = await bcrypt.compare(password, user.password)
            
            if(!isPasswordCorrect){
                return res.status(401).json({
                    success : false,
                    message : "Invalid username or password."
                })
            }

            res.status(200).json({
                success : true,
                message : "Login Successful"
            })

        } catch (error) {
            console.log("Something Went Wrong.")
            return res.status(500).json({
                success : false,
                message : "Internal Server Error"
            })
        }
})

module.exports = auth;