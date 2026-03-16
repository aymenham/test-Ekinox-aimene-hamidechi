import { Saga } from "../types/index";

const BASE = "/api/sagas";

export const sagasApi = {
  getAll: (): Promise<Saga[]> => fetch(BASE).then((r) => r.json()),

  create: (name: string): Promise<Saga> =>
    fetch(BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    }).then((r) => r.json()),

  update: (id: number, name: string): Promise<Saga> =>
    fetch(`${BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    }).then((r) => r.json()),

  remove: (id: number): Promise<void> =>
    fetch(`${BASE}/${id}`, { method: "DELETE" }).then(() => undefined),
};
