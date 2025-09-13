import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
    origin: "*",
    methods: ["GET", "POST" ],

});

const teams = [
  { id: 1, name: "Mercedes-AMG Petronas Formula One Team", base: "Brackley (chassis) / Brixworth (power unit), UK" },
  { id: 2, name: "Oracle Red Bull Racing", base: "Milton Keynes, UK" },
  { id: 3, name: "Scuderia Ferrari HP", base: "Maranello, Italy" },
  { id: 4, name: "McLaren Formula 1 Team", base: "Woking, UK" },
  { id: 5, name: "Aston Martin Aramco F1 Team", base: "Silverstone (Technology Campus), UK" },
  { id: 6, name: "BWT Alpine F1 Team", base: "Enstone, UK (chassis); Viry‑Châtillon, France (engine)" },
  { id: 7, name: "Visa Cash App Racing Bulls F1 Team", base: "Faenza, Italy" },
  { id: 8, name: "Stake F1 Team Kick Sauber", base: "Hinwil, Switzerland" },
  { id: 9, name: "Williams Racing", base: "Grove, Oxfordshire, UK" },
  { id: 10, name: "MoneyGram Haas F1 Team", base: "Kannapolis, USA; Banbury, UK; Maranello, Italy" },
]


const drivers = [
    { id: 1, name: "Lewis Hamilton", team: "Ferrari" },
    { id: 2, name: "Verstappen", team: "Red Bull Racing" },
    { id: 3, name: "Leclerc", team: "Ferrari" },
];

server.get("/teams", async (request, response) => {
    response.type("application/json").code(200);
    return { teams };
});

server.get("/drivers", async (request, response) => {
    response.type("application/json").code(200);
    return { drivers };
});

interface DriverParams {
    id: string;
}

server.get<{Params:DriverParams}>("/drivers/:id", async (request, response) => {
    const id  = parseInt(request.params.id);
    const driver = drivers.find(d => d.id === id);
    if (!driver) {
        response.type("application/json").code(404);
        return { message: "Driver not found" };
    } else {
        response.type("application/json").code(200);
        return { driver };
    }
});


server.listen({ port: 2123 }, () => {
    console.log("Server init");
});