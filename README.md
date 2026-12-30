# Truck

Mobile app to find nearby parking and book a spot. Built as a freelance project.
Status: in development.

## Tech stack

- **Mobile:** React Native 0.81 (Expo 54), Redux Toolkit, Redux-Saga, React Native Maps
- **API:** Node.js, NestJS 11, TypeORM, Passport JWT, Swagger
- **Database:** PostgreSQL
- **Payments:** Stripe Checkout

## Features

- Nearby parking on a map, based on your location
- Parking registration with amenities
- Vehicle registration
- Reservations with online payment
- Booking cancellation (API)
- Unpaid reservations expire automatically
- Booking history
- Ratings
- Users, roles and permissions

## Roadmap

- Real-time availability
- Push notifications
- Booking confirmation emails

## Setup

```bash
git clone https://github.com/mcada01/truck.git
cd truck
```

Copy `apps/api/.env.example` and `apps/front/.env.example` to `.env` in each folder and fill in the values.

API:

```bash
cd apps/api
yarn install
yarn start
```

Mobile app:

```bash
cd apps/front
yarn install
npx expo start
```
