/**
 * BÀI 15-40: Promise & Async variations
 */

// ===== BÀI 15: Promise.all =====
async function fetchMultiple(urls) {
    // TODO: Fetch nhiều URLs cùng lúc, trả về array kết quả
}

// ===== BÀI 16: Promise.race =====
async function fetchRace(urls) {
    // TODO: Trả về kết quả của request nhanh nhất
}

// ===== BÀI 17: Promise.allSettled =====
async function fetchAllSettled(urls) {
    // TODO: Fetch tất cả, trả về cả success và failed
}

// ===== BÀI 18: Sequential requests =====
async function fetchSequential(ids) {
    // TODO: Fetch từng id một, đợi xong mới fetch tiếp
}

// ===== BÀI 19: Parallel requests =====
async function fetchParallel(ids) {
    // TODO: Fetch tất cả id cùng lúc
}

// ===== BÀI 20: Custom Promise =====
function delay(ms) {
    // TODO: Trả về Promise resolve sau ms milliseconds
}

// ===== BÀI 21: Promise với callback =====
function fetchWithCallback(url, callback) {
    // TODO: Fetch và gọi callback(error, data)
}

// ===== BÀI 22: Convert callback to Promise =====
function promisify(fn) {
    // TODO: Convert callback-based function sang Promise
}

// ===== BÀI 23: Handle empty response =====
async function handleEmptyResponse(url) {
    // TODO: Xử lý khi response trống
}

// ===== BÀI 24: Axios với custom headers =====
async function fetchWithHeaders(url, headers) {
    // TODO: Fetch với custom headers
}

// ===== BÀI 25: POST với form data =====
async function postFormData(url, formData) {
    // TODO: POST multipart/form-data
}

// ===== BÀI 26: Download file =====
async function downloadFile(url) {
    // TODO: Download file với responseType: 'blob'
}

// ===== BÀI 27: Cancel request =====
async function fetchWithCancel(url) {
    // TODO: Tạo request có thể cancel được
}

// ===== BÀI 28: Progress tracking =====
async function fetchWithProgress(url, onProgress) {
    // TODO: Track download progress
}

// ===== BÀI 29: Batch requests =====
async function batchRequests(requests, batchSize = 5) {
    // TODO: Fetch theo batch, mỗi batch batchSize requests
}

// ===== BÀI 30: Cache responses =====
const cache = new Map();
async function fetchWithCache(url) {
    // TODO: Trả về cached response nếu có
}

// ===== BÀI 31-35: Error scenarios =====
async function handleNetworkError() {
    // TODO: Xử lý lỗi mạng
}

async function handleTimeout() {
    // TODO: Xử lý timeout
}

async function handleInvalidJSON() {
    // TODO: Xử lý JSON parse error
}

async function handleUnauthorized() {
    // TODO: Xử lý 401 error
}

async function handleRateLimit() {
    // TODO: Xử lý 429 rate limit
}

// ===== BÀI 36-40: Real-world patterns =====
async function fetchPaginated(url, page = 1, limit = 10) {
    // TODO: Fetch với pagination
}

async function searchWithDebounce(query) {
    // TODO: Search với debounce 300ms
}

async function fetchWithPolling(url, interval = 5000) {
    // TODO: Polling data mỗi interval ms
}

async function fetchWithExponentialBackoff(url) {
    // TODO: Retry với exponential backoff
}

async function createApiClient(baseURL) {
    // TODO: Tạo axios instance với interceptors
}

// ===== TEST =====
console.log("Chạy các bài test trong file này!");
