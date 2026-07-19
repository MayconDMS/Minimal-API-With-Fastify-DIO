import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true })
server.register(cors, {
    origin: "*"
});

const teams = [
  {
    "id": 1,
    "team": "Red Bull Racing",
    "base": "Milton Keynes, England",
    "driver": "Max Verstappen"
  },
  {
    "id": 2,
    "team": "Mercedes",
    "base": "Brackley, England",
    "driver": "George Russell"
  },
  {
    "id": 3,
    "team": "Ferrari",
    "base": "Maranello, Italy",
    "driver": "Charles Leclerc"
  },
  {
    "id": 4,
    "team": "McLaren",
    "base": "Woking, England",
    "driver": "Lando Norris"
  },
  {
    "id": 5,
    "team": "Aston Martin",
    "base": "Silverstone, England",
    "driver": "Fernando Alonso"
  },
  {
    "id": 6,
    "team": "Alpine",
    "base": "Enstone, England",
    "driver": "Pierre Gasly"
  },
  {
    "id": 7,
    "team": "Williams",
    "base": "Grove, England",
    "driver": "Alexander Albon"
  },
  {
    "id": 8,
    "team": "Racing Bulls",
    "base": "Faenza, Italy",
    "driver": "Yuki Tsunoda"
  },
  {
    "id": 9,
    "team": "Kick Sauber",
    "base": "Hinwil, Switzerland",
    "driver": "Nico Hülkenberg"
  },
  {
    "id": 10,
    "team": "Haas",
    "base": "Kannapolis, United States",
    "driver": "Esteban Ocon"
  }
]

server.get("/teams", async (request, response) => {
    response.type("application/json").code(200);
    return [{teams}];
});

server.get("/drivers", async (request, response) => {
    response.type("application/json").code(200);
    return teams.map(team => team.driver)
});

interface DriverParams {
  id: string;
}

server.get<{ Params: DriverParams }>("/drivers/:id", async (request, response) => {
  const id = parseInt(request.params.id);
  const driver = teams.find( (d) => d.id === id );
  if (!driver) {
    response.type("application/json").code(404);
    return { message: "Driver not found" };
  }
  else {
    response.type("application/json").code(200);
    return driver;
  }
})


server.listen({port:3333}, () => {
    console.log("Server init");
});
