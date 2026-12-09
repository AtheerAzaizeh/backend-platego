# Plate&Go — Back End

The REST API and real-time server behind **Plate&Go**, an app that helps drivers through the license plate: find a car by its plate, tell the owner about a problem, chat or call them, and ask nearby volunteers for roadside help.

Built with **Node.js, Express, MongoDB (Mongoose), Socket.IO and JWT**.

| | |
| --- | --- |
| Live app | [platego.netlify.app](https://platego.netlify.app) |
| Front end | [AtheerAzaizeh/frontend-plate-go](https://github.com/AtheerAzaizeh/frontend-plate-go) |
| Team repository | [karammhajne/platego](https://github.com/karammhajne/platego) |

## Features

- **Accounts.** Sign up and log in with an email or phone number. Passwords are hashed with bcrypt, sessions use a JSON Web Token (7 days), and password hashes are never returned by the API.
- **Cars.** Add, edit and remove your cars, and find any car by its plate.
- **Reports to the owner.** Report a problem (blocked car, lights left on, child left inside, mechanical issue) with coordinates. The owner gets a stored notification and a real-time alert.
- **Chat.** One conversation per car owner, with live messages, typing indicators and read receipts.
- **Voice calls.** WebRTC call signaling (offer, answer, ICE candidates) relayed through Socket.IO.
- **Roadside rescue.** A driver sends a rescue request, every available volunteer is alerted, one accepts, and both share their live location in a rescue room.
- **Volunteers.** Users can register as volunteers and switch their availability on and off.

## API

Every route except sign-up and log-in needs `Authorization: Bearer <token>`.

| Area | Endpoints |
| --- | --- |
| Auth | `POST /api/auth/signup`, `POST /api/auth/login` |
| Users | `GET /api/user/me`, `PUT /api/user/:id` (own profile only), `PUT /api/user/become-volunteer`, `PUT /api/user/toggle-availability`, `GET /api/user` |
| Cars | `GET /api/cars`, `POST /api/cars`, `PUT /api/cars/:id`, `DELETE /api/cars/:id`, `GET /api/cars/:plate`, `GET /api/cars/id/:id` |
| Reports | `POST /api/reports/create-with-coordinates`, `GET /api/reports/my`, `GET /api/reports/all`, `GET /api/reports/:id`, `GET /api/reports/car/:plate`, `DELETE /api/reports/:id` |
| Chat | `POST /api/chat/create-or-get`, `GET /api/chat/my-chats`, `GET /api/chat/:chatId` |
| Messages | `POST /api/message`, `GET /api/message/:chatId` |
| Notifications | `GET /api/notification/my`, `POST /api/notification/my`, `PUT /api/notification/mark-read`, `DELETE /api/notification/:id` |
| Rescue | `POST /api/rescue/create`, `GET /api/rescue/my`, `GET /api/rescue/all`, `GET /api/rescue/:id`, `PUT /api/rescue/accept/:id`, `DELETE /api/rescue/:id` |
| Volunteers | `GET /api/volunteer`, `GET /api/volunteer/status`, `GET /api/volunteer/updates`, `POST /api/volunteer/register` |
| Calls | `GET /api/calls/active` |

## Real-time events (Socket.IO)

| Purpose | Events |
| --- | --- |
| Rooms | `joinUser`, `joinAsVolunteer`, `joinChat`, `joinRescueRoom` |
| Chat | `newMessage`, `newMessageNotification`, `chatListUpdate`, `typing`, `stopTyping`, `messageRead` |
| Reports | `newReportNotification`, `new-notification` |
| Rescue | `newRescueRequest`, `rescueAccepted`, `locationUpdate` |
| Calls | `initiateCall`, `incomingCall`, `acceptCall`, `callAccepted`, `rejectCall`, `callRejected`, `endCall`, `callEnded`, `webrtc-offer`, `webrtc-answer`, `webrtc-ice-candidate` |

## Running locally

```bash
npm install
npm run dev        # nodemon; use npm start in production
```

Create a `.env` file:

| Variable | Description |
| --- | --- |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign tokens |
| `FRONTEND_URL` | The front end's origin, the only origin CORS allows |
| `PORT` | Port to listen on (default `3000`) |

## Project structure

```text
server.js        Express app, CORS, Socket.IO rooms and events
routes/          One router per area (auth, cars, reports, chat, ...)
controllers/     Request handlers, including WebRTC call signaling
models/          Mongoose schemas: User, Car, Report, Chat, Message, Notification, RescueRequest
middleware/      JWT authentication
data-json/       Reference data: car makes, models and years; Israeli cities
```
