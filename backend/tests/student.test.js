import request from "supertest";
import app from "../app.js";


// describe("Student API Testing", () => {
//     test("GET /api/student should return success", async () => {
//         const response = await request(app).get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("Student API Routes");
//     });

//     test("GET /api/students should return 401", async () => {
//         const response = await request(app).get("/api/students");

//         expect(response.status).toBe(401);
//         expect(response.body.message).toBe("Please login first");
//     });

//     test("GET /api/students/profile should return 401", async () => {
//         const response = await request(app).get("/api/students/profile");

//         expect(response.status).toBe(401);
//         expect(response.body.message).toBe("Please login first");
//     });
// });

const agent = request.agent(app);
let studentId;

//Unique email for every test run
const testStudent = {
    name: "Test Student",
    email: "test@gmail.com",
    department: "Computer Science",
    age: 22,
    password: "test123456",
    imageUrl: "imageUrl",
    imagePublicId: "imagePublicId"
};

beforeAll(async () => {
    await connectDB();

    const login = await agent .post("/api/students/login")
    .set("Content-Type", "application/json; charset")
})