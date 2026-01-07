import type { CreatePerson } from "../models/CreatePerson";
import type { Person } from "../models/Person";
import { httpClient } from "./httpClient";

export const personService = {
    list: async(): Promise<Person[]> => {
        const response = await httpClient.get<Person[]>("/persons");
        return response.data;
    },

    create: async(person: CreatePerson): Promise<void> => {
        await httpClient.post("/persons", person);
    },

    delete: async(id: number): Promise<void> => {
        await httpClient.delete(`/persons/${id}`);
    }
}