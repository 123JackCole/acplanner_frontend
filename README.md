AC Planner
========================

AC Planner is a site aimed at Animal Crossing New Horizons enthusiasts!

Here's a video [demo](https://www.youtube.com/watch?v=lEGqJHjB6ck)

---

## Installation

1. Set up the [backend](https://github.com/123JackCole/acplanner_backend)
2. Clone the repository
3. Navigate your terminal directory inside of the cloned repo
4. Run npm install (needs Node 22.13 or newer in the 22 line, or Node 24+)
5. Run npm start

---

## Starting the Application

Once everything is installed the pattern to open the site should be: 

1. Start Postgres
2. Run rails s on to start the backend
3. Run npm start on the frontend, then open the address it prints

The development server talks to a backend at `http://localhost:3000/api/v1`. To use another one, set `VITE_API_ROOT` to its address, for example in a `.env.local` file. Every `VITE_` value ends up in the public bundle, so never put a key or password in one.

---

## Other Commands

- `npm test` runs the tests (no backend needed)
- `npm run lint` checks the code
- `npm run build` creates the production build in `dist/`
- `npm run deploy` builds and publishes to GitHub Pages

---

## Technology Used

Ruby, 
ActiveRecord,
Rails,
Postgres,
Javascript, 
React,
Vite

---

## Contributing

This project gets its information from the [Nookipedia API](https://nookipedia.com/api/)

Styling is done with [Bootstrap](https://github.com/twbs).

---

## Author

Jack Cole - [GitHub](https://github.com/123JackCole)

---

## License

This project is licensed under [MIT](https://en.wikipedia.org/wiki/MIT_License#References)

Copyright (c) <2020> <Jack Cole>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
