import request from "supertest";
import app from "../app.js";
import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";
import Test from "supertest/lib/test";
import { updateStudent } from "../controller/studentController.js";
beforeAll(async () => {await connectTestDB();});
beforeEach(async () => {await clearTestDB();});
afterAll(async ()=> {await closeTestDB();});

describe("Student API Testing", () => {
    // test case 1
    test("GET students", async () => {
        const response = await request(app)
            .get("/api/students");
        
        expect(response.statusCode).toBe(200);
    });
    // test case 2
    test("POST student",async () => {
        const newStudent = {
            name: "rithika",
            email: "rithika@gmail.com",
            department: "CSE",
            age: 22,
            password: "password@123",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };
        const response = await request(app)
            .post("/api/students")
            .send(newStudent);

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully");
    });

    // test case 3
    test("PUT student",async () => {
        const newStudent = {
            name: "rithika",
            email: "rithika@gmail.com",
            department: "CSE",
            age: 22,
            password: "password@123",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };
        const response = await request(app)
            .post("/api/students")
            .send(newStudent);
            let studentId=response.body.student._id;
            const updatedStudent = {
                name: "loku",
                email: "loku@gmail.com",
                department: "CSBS",
                age: 32,
                password: "password",
                imageUrl: "http://example.com/image.jpg",
                imagePublicId: "image123"
            }

        //update student
        const respons = await request(app)
        .put(`/api/students/${studentId}`)
        .send(updatedStudent)

        expect(respons.statusCode).toBe(200);
    });

        //Test Case 4
    test("DELETE student",async ()=>{
        const newStudent ={
            name: "loku",
            email: "loku@gmail.com",
            department: "CSBS",
            age: 32,
            password: "password",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };
        const response = await request(app)
        .post("/api/students/")
        .send(newStudent)

        let studentId=response.body.student._id;

        

        //Update Student
        const respons=await request(app)
        .delete(`/api/students/${studentId}`)

        expect(respons.statusCode).toBe(200)
        expect(respons.body.message).toBe("Deleted successfully")
        
     
    });

});
