import http from "http";

const students = [];

const server = http.createServer((req, res) => {
    const { method, url } = req;

    // Create student
    if (method === "POST" && url === "/students") {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk.toString();
        });

        req.on("end", () => {
            const newStudent = JSON.parse(body);
            students.push(newStudent);

            res.writeHead(201, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify(newStudent));
        });

    // Get all students
    } else if (method === "GET" && url === "/students") {

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(students));

    // Get student by ID
    } else if (method === "GET" && url.startsWith("/students/")) {

        const studentId = parseInt(url.split("/")[2]);

        const student = students.find(
            (s) => s.id === studentId
        );

        if (student) {
            res.writeHead(200, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify(student));
        } else {
            res.writeHead(404, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                message: "Student not found"
            }));
        }

    // Update student
    } else if (method === "PUT" && url.startsWith("/students/")) {

        const studentId = parseInt(url.split("/")[2]);

        let body = "";

        req.on("data", (chunk) => {
            body += chunk.toString();
        });

        req.on("end", () => {
            const updatedData = JSON.parse(body);

            const studentIndex = students.findIndex(
                (s) => s.id === studentId
            );

            if (studentIndex !== -1) {

                students[studentIndex] = {
                    ...students[studentIndex],
                    ...updatedData
                };

                res.writeHead(200, {
                    "Content-Type": "application/json"
                });

                res.end(
                    JSON.stringify(students[studentIndex])
                );

            } else {

                res.writeHead(404, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Student not found"
                }));
            }
        });

    // Delete student
    } else if (method === "DELETE" && url.startsWith("/students/")) {

        const studentId = parseInt(url.split("/")[2]);

        const studentIndex = students.findIndex(
            (s) => s.id === studentId
        );

        if (studentIndex !== -1) {

            const deletedStudent = students.splice(
                studentIndex,
                1
            );

            res.writeHead(200, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify(deletedStudent));

        } else {

            res.writeHead(404, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                message: "Student not found"
            }));
        }

    } else {

        res.writeHead(404, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "Route not found"
        }));
    }
});

server.listen(4000, () => {
    console.log("Server running at http://localhost:4000");
});