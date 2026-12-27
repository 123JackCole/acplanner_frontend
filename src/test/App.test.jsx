import { beforeEach, describe, expect, test } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";
import DailyEvents from "../components/DailyEventsContainer";
import { fakeApi } from "./fakeApi";

let api;
beforeEach(() => {
  api = fakeApi();
});

const open = (path, token) => {
  if (token) localStorage.setItem("token", token);
  window.location.hash = path;
  return render(<App />);
};
const ticks = () => screen.getAllByRole("checkbox").map((box) => box.checked);
const field = (container, name) => container.querySelector(`[name=${name}]`);

describe("logging in", () => {
  test.each(["/bugs", "/fish", "/fossils", "/villagers"])(
    "%s sends visitors who aren't logged in to the login page",
    async (path) => {
      open(path);
      expect(await screen.findByRole("button", { name: "Login" })).toBeVisible();
      expect(window.location.hash).toBe("#/login");
    }
  );

  test("a wrong password shows an error and keeps you on the page", async () => {
    const { container } = open("/login");
    await userEvent.type(field(container, "username"), "isabelle");
    await userEvent.type(field(container, "password"), "wrong");
    await userEvent.click(screen.getByRole("button", { name: "Login" }));
    expect(await screen.findByText(/password was incorrect/i)).toBeVisible();
    expect(window.location.hash).toBe("#/login");
    expect(localStorage.getItem("token")).toBeNull();
  });

  test("the right password opens the dashboard, and logging out leaves it", async () => {
    const { container } = open("/login");
    await userEvent.type(field(container, "username"), "isabelle");
    await userEvent.type(field(container, "password"), "right");
    await userEvent.click(screen.getByRole("button", { name: "Login" }));
    expect(await screen.findByText("Hit Rocks")).toBeVisible();
    expect(localStorage.getItem("token")).toBe("good-token");

    await userEvent.click(screen.getByRole("link", { name: "Logout" }));
    expect(await screen.findByRole("button", { name: "Sign Up" })).toBeVisible();
    expect(localStorage.getItem("token")).toBeNull();
  });

  test("signing up opens the dashboard", async () => {
    const { container } = open("/signup");
    await userEvent.type(field(container, "username"), "tom");
    await userEvent.type(field(container, "password"), "secret");
    await userEvent.click(container.querySelector("[type=submit]"));
    expect(await screen.findByText("Hit Rocks")).toBeVisible();
    expect(localStorage.getItem("token")).toBe("good-token");
  });

  test("a username that is taken doesn't log you in", async () => {
    const { container } = open("/signup");
    await userEvent.type(field(container, "username"), "isabelle");
    await userEvent.type(field(container, "password"), "secret");
    await userEvent.click(container.querySelector("[type=submit]"));
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    expect(window.location.hash).toBe("#/signup");
    expect(localStorage.getItem("token")).toBeNull();
  });

  test("an expired login goes back to the start page instead of a blank dashboard", async () => {
    open("/dashboard", "expired-token");
    expect(await screen.findByRole("button", { name: "Log In" })).toBeVisible();
    expect(screen.queryByText("Daily Checklist")).toBeNull();
  });
});

describe("daily checklist", () => {
  test("shows the boxes that were ticked before", async () => {
    open("/dashboard", "good-token");
    await screen.findByText("Hit Rocks");
    expect(ticks()).toEqual([true, false, true, false, true]);
  });

  test("ticking a box saves the whole list, and it is still there next time", async () => {
    const first = open("/dashboard", "good-token");
    await screen.findByText("Hit Rocks");
    await userEvent.click(screen.getAllByRole("checkbox")[1]);
    await userEvent.click(screen.getAllByRole("checkbox")[4]);
    expect(ticks()).toEqual([true, true, true, false, false]);
    expect(api.saved).toEqual([
      { id: 101, user_id: 1, checked_statuses: "[true,true,true][false,true]" },
      { id: 101, user_id: 1, checked_statuses: "[true,true,true][false,false]" },
    ]);

    first.unmount();
    open("/dashboard", "good-token");
    await screen.findByText("Hit Rocks");
    expect(ticks()).toEqual([true, true, true, false, false]);
  });
});

describe("list pages", () => {
  test.each([
    ["/bugs", "Common Butterfly", "Scientific name: Pieris rapae"],
    ["/fish", "Bitterling", "Scientific name: Rhodeus ocellatus"],
    ["/fossils", "Acanthostega", "Period: Devonian"],
    ["/villagers", "Raymond", "Sign: Libra"],
  ])("%s lists its entries and opens and closes the details", async (path, name, detail) => {
    const { container } = open(path, "good-token");
    expect(await screen.findByRole("heading", { name, level: 4 })).toBeVisible();

    const details = container.querySelector(".modal");
    expect(details).toHaveClass("display-none");
    await userEvent.click(screen.getByRole("button", { name: "More Info" }));
    expect(details).toHaveClass("display-block");
    expect(within(details).getByText(detail)).toBeInTheDocument();
    await userEvent.click(within(details).getByText("Close"));
    expect(details).toHaveClass("display-none");
  });

  test("details the game data doesn't have are left out", async () => {
    open("/bugs", "good-token");
    await screen.findByRole("heading", { name: "Common Butterfly" });
    expect(screen.queryByText(/Time:/)).toBeNull();
    expect(screen.queryByText(/N\/A/)).toBeNull();
  });
});

describe("today's events", () => {
  test("a birthday shows the villager's picture, other events don't", () => {
    render(
      <DailyEvents
        events={{
          message: "Today's events",
          events: ["Raymond's birthday", "Fishing Tourney"],
          villager_images: ["raymond.png"],
        }}
      />
    );
    expect(screen.getByText("Fishing Tourney")).toBeVisible();
    expect(screen.getAllByRole("img")).toHaveLength(1);
    expect(screen.getByRole("img", { name: "Raymond's birthday" })).toBeVisible();
  });
});
