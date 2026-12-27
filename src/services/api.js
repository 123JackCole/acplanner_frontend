// Set VITE_API_ROOT to use another backend. It ends up in the public bundle,
// so it must only ever hold an address, never a key.
const API_ROOT =
  import.meta.env.VITE_API_ROOT ||
  (import.meta.env.DEV
    ? "http://localhost:3000/api/v1"
    : "https://ac-planner.herokuapp.com/api/v1");

const token = () => localStorage.getItem("token");

const headers = () => {
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: token(),
  };
};

const getBugs = () => {
  return fetch(`${API_ROOT}/bugs/`, { headers: headers() }).then((res) =>
    res.json()
  );
};

const getFish = () => {
  return fetch(`${API_ROOT}/fish/`, { headers: headers() }).then((res) =>
    res.json()
  );
};

const getFossils = () => {
  return fetch(`${API_ROOT}/fossils/`, { headers: headers() }).then((res) =>
    res.json()
  );
};

const getVillagers = () => {
  return fetch(`${API_ROOT}/villagers/`, { headers: headers() }).then((res) =>
    res.json()
  );
};

const newUser = (data) => {
  return fetch(`${API_ROOT}/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ user: data }),
  }).then((res) => res.json());
};

const login = (data) => {
  return fetch(`${API_ROOT}/login`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(data),
  }).then((res) => res.json());
};

const getCurrentUser = () => {
  return fetch(`${API_ROOT}/current_user`, {
    headers: headers(),
  }).then((res) => {
    // An expired or invalid token gets a 401 whose body has no "error" field.
    return res.ok ? res.json() : { error: "Not logged in" };
  });
};

const getChecklist = (user_id) => {
  return fetch(`${API_ROOT}/dailychecklists/${user_id}`, {
    headers: headers(),
  }).then((res) => res.json());
};

// maybe just pass in the hash to see if that works?
const putChecklist = (checklist) => {
  let string_statuses = "";
  checklist.checked_statuses.forEach((outerArray) => {
    string_statuses += "[";
    outerArray.forEach((char, index) => {
      string_statuses += char;
      if (index !== outerArray.length - 1) {
        string_statuses += ",";
      }
    });
    string_statuses += "]";
  });

  return fetch(`${API_ROOT}/dailychecklists/${checklist.user_id}`, {
    method: "PUT",
    headers: headers(),
    body: JSON.stringify({
      dailychecklist: {
        id: checklist.id,
        user_id: checklist.user_id,
        checked_statuses: string_statuses,
      },
    }),
  }).then((res) => res.json());
};

const getTasks = (checklist_id) => {
  return fetch(`${API_ROOT}/tasks/${checklist_id}`, {
    headers: headers(),
  }).then((res) => res.json());
};

// Today's events come from the Nookipedia API, which needs a private key.
// Anything in this app ends up in the public bundle (VITE_* variables
// included), so the request has to be made by the backend. Until the backend
// has an endpoint for it, there are no events to show.
const getEventsToday = () => Promise.resolve({});

export const api = {
  auth: {
    login,
    getCurrentUser,
    newUser,
  },
  bugs: {
    getBugs,
  },
  fish: {
    getFish,
  },
  fossils: {
    getFossils,
  },
  villagers: {
    getVillagers,
  },
  checklists: {
    getChecklist,
    putChecklist,
  },
  tasks: {
    getTasks,
  },
  events: {
    getEventsToday,
  },
};
