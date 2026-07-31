# Backend Debugging Checklist

## 🎯 Overview
The frontend has been fixed to:
- Properly handle login state persistence
- Send correctly formatted data to all APIs
- Handle API responses with proper error handling
- Support both `{ success: true }` and `{ message: "..." }` response formats

## ✅ Frontend Changes Made
1. **Login state** - Now properly persists across page reloads
2. **API calls** - All send only: `name`, `price`, `image`, `email` to order/wishlist/cart APIs
3. **Error handling** - Proper try-catch and HTTP error checking
4. **Response handling** - Support both `data.success` and `data.message` formats

---

## ❌ Backend Issues to Check

### 1. **ORDER API** (`POST /order`)
**What frontend sends:**
```javascript
{
  name: "Pet/Product Name",
  price: 100,
  image: "http://...",
  email: "user@example.com"
}
```

**Check your backend:**
- ✅ Controller receives all 4 fields correctly
- ✅ MongoDB saves with email field (NOT converted/hashed)
- ✅ Response returns `{ success: true }` or `{ message: "Order created successfully" }`
- ✅ HTTP status 200 (success) not 500 (error)

**To verify:**
```bash
# Test with curl:
curl -X POST http://localhost:7000/order \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Pet",
    "price": 100,
    "image": "https://example.com/image.jpg",
    "email": "test@example.com"
  }'
```

Expected response:
```json
{
  "success": true,
  "message": "Order created successfully"
}
```

---

### 2. **WISHLIST API** (`GET & POST /wishlist`)

**GET Request:**
- URL: `http://localhost:7000/wishlist?email=user@example.com`
- Frontend expects: Array of items OR `{ data: [...] }`

**POST Request (Add to wishlist):**
```javascript
{
  name: "Item Name",
  price: 100,
  image: "http://...",
  email: "user@example.com"
}
```

**Check your backend:**
- ✅ GET /wishlist filters by email correctly
- ✅ POST saves with email field
- ✅ Returns array directly or `{ data: [...] }`
- ✅ No duplicates allowed (optional but nice)

**To verify:**
```bash
# GET wishlist:
curl http://localhost:7000/wishlist?email=test@example.com

# Expected: Array of items
# [{ name: "...", price: 100, image: "...", email: "test@example.com" }, ...]
```

---

### 3. **CART API** (`GET & POST /cart`)

**GET Request:**
- URL: `http://localhost:7000/cart?email=user@example.com`
- Frontend expects: Array of items OR `{ data: [...] }`

**POST Request (Add to cart):**
```javascript
{
  name: "Item Name",
  price: 100,
  image: "http://...",
  email: "user@example.com"
}
```

**Check your backend:**
- ✅ GET /cart filters by email correctly
- ✅ POST saves with email field
- ✅ Returns array directly or `{ data: [...] }`

---

### 4. **ORDERS API** (`GET /orders`)

**GET Request:**
- URL: `http://localhost:7000/orders?email=user@example.com`
- Frontend expects: Array of orders OR `{ data: [...] }`

**Check your backend:**
- ✅ GET /orders filters by email correctly
- ✅ Returns array directly or `{ data: [...] }`

---

## 🔍 Common Issues to Debug

### Issue 1: "Failed to complete adoption/order"
**Possible causes:**
1. Backend is returning HTTP error (500, 400, etc.)
   - Check server console for error logs
   - Verify request is hitting the endpoint

2. Response format is wrong
   - Backend not returning JSON
   - Missing `success` or `message` field

**Fix:**
```javascript
// Backend should always respond:
res.status(200).json({ 
  success: true, 
  message: "Order created successfully" 
})
```

### Issue 2: "Wishlist page is empty"
**Possible causes:**
1. GET /wishlist is not filtering by email correctly
2. Email is not being saved when POST to /wishlist
3. MongoDB query is case-sensitive (email should be case-insensitive)

**Fix:**
```javascript
// Use regex for case-insensitive search:
{ email: { $regex: email, $options: 'i' } }
```

### Issue 3: "Cart shows nothing"
**Possible causes:**
1. Same as wishlist - email mismatch
2. Frontend email !== Backend email

**Debug:**
```javascript
// Log the email being sent from frontend
console.log("Cart email:", email); // Check browser console
```

---

## 📋 MongoDB Schema Check

Ensure your schemas include `email` field:

```javascript
// Order Schema
{
  name: String,
  price: Number,
  image: String,
  email: String,  // MUST be present and not hashed
  createdAt: { type: Date, default: Date.now }
}

// Wishlist Schema
{
  name: String,
  price: Number,
  image: String,
  email: String,  // MUST be present and not hashed
  createdAt: { type: Date, default: Date.now }
}

// Cart Schema
{
  name: String,
  price: Number,
  image: String,
  email: String,  // MUST be present and not hashed
  createdAt: { type: Date, default: Date.now }
}
```

---

## ✅ Testing Steps

1. **Clear localStorage:**
   ```javascript
   localStorage.clear()
   ```

2. **Register/Login user:**
   - Go to `/register`
   - Create account (email: test@example.com)
   - Go to `/login`
   - Login with same email

3. **Check browser console:**
   - Open DevTools (F12)
   - Click Console tab
   - Check for any error messages

4. **Test Order Creation:**
   - Go to /products or /pets
   - Click Buy Now / Adopt Now
   - Check browser Network tab (F12 > Network)
   - Look at the POST /order request
   - Check Response tab

5. **Test Wishlist:**
   - Click Wishlist button
   - Go to /wishlist page
   - Check if items appear

---

## 📞 Need Help?

Share the following from your backend:
1. Order controller code
2. Wishlist controller code
3. Cart controller code
4. MongoDB schemas
5. Any error logs from terminal

This will help identify exact backend issues.
