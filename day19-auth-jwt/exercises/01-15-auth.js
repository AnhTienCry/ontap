// Day 19 - JWT Authentication Exercises
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

/*
📌 BÀI 01: Hash Password
Hash password với bcrypt
*/
async function hashPassword(password) {
    // Code ở đây
}


/*
📌 BÀI 02: Compare Password
So sánh password với hash
*/
async function comparePassword(password, hash) {
    // Code ở đây
}


/*
📌 BÀI 03: Generate Token
Tạo JWT token
*/
function generateToken(payload) {
    // Code ở đây
}


/*
📌 BÀI 04: Verify Token
Verify và decode JWT
*/
function verifyToken(token) {
    // Code ở đây
}


/*
📌 BÀI 05: Auth Middleware
Middleware check token
*/
function authMiddleware(req, res, next) {
    // Code ở đây
}


/*
📌 BÀI 06: Register User
API đăng ký user mới
*/
// Code ở đây:


/*
📌 BÀI 07: Login User
API đăng nhập
*/
// Code ở đây:


/*
📌 BÀI 08: Protected Route
Route yêu cầu authentication
*/
// Code ở đây:


/*
📌 BÀI 09: Get Current User
Lấy thông tin user hiện tại từ token
*/
// Code ở đây:


/*
📌 BÀI 10: Logout
Xử lý logout (client-side token removal)
*/
// Code ở đây:


/*
📌 BÀI 11: Refresh Token
Tạo và verify refresh token
*/
// Code ở đây:


/*
📌 BÀI 12: Role-based Access
Middleware check user role
*/
function roleMiddleware(allowedRoles) {
    // Code ở đây
}


/*
📌 BÀI 13: Password Reset
Generate và verify reset token
*/
// Code ở đây:


/*
📌 BÀI 14: Token Expiration
Handle expired tokens
*/
// Code ở đây:


/*
📌 BÀI 15: Complete Auth API
Full authentication system
*/
// Code ở đây:

