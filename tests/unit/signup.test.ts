import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "../../src/app/api/signup/route";
import { greeting, isContact, isName } from "../../src/lib/signup";

let ip = 0;
const send = (body: unknown, from = `10.0.0.${++ip}`) =>
  POST(new Request("http://localhost/api/signup", {
    method: "POST",
    headers: { "content-type": "application/json", "x-nf-client-connection-ip": from },
    body: typeof body === "string" ? body : JSON.stringify(body),
  }));
const good = { name: "Ali", contact: "0300-1234567" };

describe("sign-up rules", () => {
  it("accepts names in any script and refuses junk", () => {
    for (const name of ["Ali", "Fatima Zahra", "O'Neil", "علی"]) expect(isName(name)).toBe(true);
    for (const name of ["", "A", "1234", "<script>", "x".repeat(31)]) expect(isName(name)).toBe(false);
  });

  it("accepts an email or a phone number", () => {
    for (const contact of ["a@example.com", "03001234567", "+92 300 123-4567"]) expect(isContact(contact)).toBe(true);
    for (const contact of ["", "hello", "12345", "a@b", "1".repeat(16)]) expect(isContact(contact)).toBe(false);
  });

  it("greets by title and name", () => {
    expect(greeting("Ali", null)).toBe("Hello, Super Ali!");
    expect(greeting("Ali", "Trailblazer")).toBe("Hello, Trailblazer Ali!");
    expect(greeting("Sara", "Visionary")).toBe("Hello, Visionary Sara!");
    expect(greeting("Ali", "Villain")).toBe("Hello, Super Ali!");
  });
});

describe("POST /api/signup", () => {
  const database = vi.fn();
  beforeEach(() => {
    vi.stubEnv("SUPABASE_URL", "https://project.example");
    vi.stubEnv("SUPABASE_SECRET_KEY", "test-key");
    database.mockReset().mockResolvedValue(new Response(null, { status: 201 }));
    vi.stubGlobal("fetch", database);
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("saves only the name and contact", async () => {
    expect((await send({ ...good, role: "admin" })).status).toBe(201);
    const [url, init] = database.mock.calls[0];
    expect(url).toBe("https://project.example/rest/v1/signups");
    expect(JSON.parse(init.body)).toEqual(good);
    expect(init.headers.apikey).toBe("test-key");
  });

  it("refuses bad input", async () => {
    for (const body of ["{broken", { name: "Ali" }, { contact: good.contact }, { ...good, name: "1" }, "x".repeat(2000)]) {
      expect((await send(body)).status).toBe(400);
    }
    expect(database).not.toHaveBeenCalled();
  });

  it("silently drops a filled trap field", async () => {
    expect((await send({ ...good, website: "spam" })).status).toBe(201);
    expect(database).not.toHaveBeenCalled();
  });

  it("limits repeated requests from one address", async () => {
    for (let i = 0; i < 30; i++) expect((await send(good, "10.9.9.9")).status).toBe(201);
    expect((await send(good, "10.9.9.9")).status).toBe(429);
  });

  it("answers 503 without detail when the database fails or is not set up", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    database.mockResolvedValue(new Response("secret detail", { status: 500 }));
    const failed = await send(good);
    expect(failed.status).toBe(503);
    expect(await failed.text()).not.toContain("secret detail");
    database.mockRejectedValue(new Error("offline"));
    expect((await send(good)).status).toBe(503);
    vi.stubEnv("SUPABASE_URL", "");
    expect((await send(good)).status).toBe(503);
  });
});
