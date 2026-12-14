# Notes

## 1. Explore (jwt.io)

Pasted a sample token into jwt.io. A JWT has three dot-separated parts:

- **header**: algorithm (`HS256`) and type
- **payload**: claims such as `sub` (user id), `role`, `iat`, `exp`
- **signature**: proves the header and payload were not changed

Anyone can decode the payload, so a JWT is **signed, not secret**. Never put passwords in it. Changing one character in the payload makes the signature check fail.

## Check-in answers

1. **Authentication** proves who you are. **Authorization** decides what you may do.
2. An **HttpOnly cookie** cannot be read by JavaScript, so an injected script (XSS) cannot steal the token. `localStorage` is readable by any script on the page.
3. **No.** With "Login with Google" the user types the password on Google's page and our server only gets a one-time code to swap for a session.
4. **Layer 3**: the server re-checks the session on every data call. The UI hide (layer 1) and the redirect (layer 2) help, but the server check is the real lock.

## 4. Reflect

What I learned:

- (add 2 or 3 lines in your own words)

Questions for the trainer:

- (add your questions here)
