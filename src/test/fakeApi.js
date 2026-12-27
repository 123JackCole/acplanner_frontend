import { vi } from "vitest";

// Answers the app's requests the way acplanner_backend does. Response shapes
// are copied from its controllers and serializers.
const TASKS = [
  { id: 1, dailychecklist_id: 101, name: "Hit Rocks", num_of_boxes: 3 },
  { id: 2, dailychecklist_id: 101, name: "Wasps From Trees", num_of_boxes: 2 },
];

const LISTS = {
  "/bugs/": [
    { id: 1, name: "Common Butterfly", image: "b.png", location: "Flying", price: "160", time_day: "N/A", time_year: "Sep-Jun", scientific_name: "Pieris rapae", family: "Pieridae", size: "N/A", rarity: "Common" },
  ],
  "/fish/": [
    { id: 1, name: "Bitterling", image: "f.png", location: "River", price: "900", time_day: "All day", time_year: "Nov-Mar", shadow: "Tiny", scientific_name: "Rhodeus ocellatus", family: "Cyprinidae", size: "6 cm", rarity: "Common" },
  ],
  "/fossils/": [
    { id: 1, name: "Acanthostega", image: "o.png", price: "2000", scientific_name: "N/A", sections: "1", period: "Devonian", length: "60 cm" },
  ],
  "/villagers/": [
    { id: 1, name: "Raymond", image: "v.png", gender: "Male", personality: "Smug", species: "Cat", birthday: "October 1", quote: "N/A", sign: "Libra", phrase: "crisp", clothes: "N/A", picture: "N/A", siblings: "N/A", goal: "N/A", fear: "N/A", favclothing: "N/A", leastfavclothing: "N/A", favcolor: "N/A" },
  ],
};

export function fakeApi() {
  const saved = [];
  let statuses = "[true,false,true][false,true]";

  const answer = (path, method, body, token) => {
    if (path === "/login") {
      return body.username === "isabelle" && body.password === "right"
        ? [200, { user: { id: 1, username: "isabelle" }, jwt: "good-token" }]
        : [401, { error: "User could not be found" }];
    }
    if (path === "/signup") {
      return body.user.username === "isabelle"
        ? [200, { error: ["Username has already been taken"] }]
        : [200, { user: { id: 1, username: body.user.username }, jwt: "good-token" }];
    }
    if (path === "/current_user") {
      return token === "good-token"
        ? [200, { id: 1, username: "isabelle" }]
        : [401, { message: "You are not logged in." }];
    }
    if (path === "/dailychecklists/1") {
      if (method === "PUT") {
        saved.push(body.dailychecklist);
        statuses = body.dailychecklist.checked_statuses;
      }
      return [200, { id: 101, user_id: 1, checked_statuses: statuses }];
    }
    if (path === "/tasks/101") return [200, TASKS];
    if (LISTS[path]) return [200, LISTS[path]];
    // Rails answers "null" when it finds no record.
    return [200, null];
  };

  vi.stubGlobal(
    "fetch",
    vi.fn(async (url, { method = "GET", headers = {}, body } = {}) => {
      const [status, data] = answer(
        url.split("/api/v1")[1],
        method,
        body && JSON.parse(body),
        headers.Authorization
      );
      return new Response(JSON.stringify(data), { status });
    })
  );

  return { saved };
}
