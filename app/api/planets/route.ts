import { NextRequest, NextResponse } from "next/server";

// Simulação de banco de dados em memória que persiste melhor durante o desenvolvimento
const planets = [
  {
    id: 1,
    name: "Mercury",
    description:
      "Mercury is the closest planet to the Sun and the smallest in the solar system. It has extreme temperature variations and no atmosphere capable of retaining heat.",
    imageURL:
      "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Venus",
    description:
      "Venus is similar in size to Earth but has a thick toxic atmosphere that traps heat, making it the hottest planet in the solar system.",
    imageURL:
      "https://images.unsplash.com/photo-1580428180121-5a1c4f06c8a0?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Earth",
    description:
      "Earth is the only known planet to support life. It has liquid water, a breathable atmosphere, and diverse ecosystems.",
    imageURL:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Mars",
    description:
      "Mars is known as the Red Planet due to its iron oxide surface. It is a major target for exploration and potential future human missions.",
    imageURL:
      "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Jupiter",
    description:
      "Jupiter is the largest planet in the solar system, famous for its Great Red Spot storm and dozens of moons.",
    imageURL:
      "https://images.unsplash.com/photo-1614314107768-6018061b5b64?q=80&w=1200&auto=format&fit=crop"
  }
];

// Configuração para evitar cache agressivo no Next.js (opcional mas recomendado em APIs)
export const dynamic = 'force-dynamic';

// GET
export async function GET() {
  console.log("GET /api/planets called, total planets:", planets.length);
  return NextResponse.json(planets);
}


// POST
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log("POST /api/planets body received:", body);

    const name = String(body.name || "").trim();
    const description = String(body.description || "").trim();
    const imageURL = String(body.imageURL || "").trim();

    if (!name || !description || !imageURL) {
      console.warn("POST /api/planets: Missing fields", { name, description, imageURL });
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // Basic URL validation
    if (!imageURL.startsWith('http') && !imageURL.startsWith('/')) {
      console.warn("POST /api/planets: Invalid URL format", { imageURL });
      return NextResponse.json({ error: "Invalid image URL format" }, { status: 400 });
    }

    const newPlanet = {
      id: planets.length > 0 ? Math.max(...planets.map(p => p.id)) + 1 : 1,
      name,
      description,
      imageURL
    };

    planets.push(newPlanet);
    console.log("POST /api/planets: Planet added:", newPlanet);

    return NextResponse.json(newPlanet, { status: 201 });

  } catch (error) {
    console.error("POST /api/planets Error:", error);
    return NextResponse.json({ error: "Invalid JSON body or server error" }, { status: 400 });
  }
}


// PUT
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();

    const id = Number(body.id);
    const name = String(body.name || "").trim();
    const description = String(body.description || "").trim();
    const imageURL = String(body.imageURL || "").trim();

    if (!id || !name || !description || !imageURL) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const planetIndex = planets.findIndex(p => p.id === id);

    if (planetIndex === -1) {
      return NextResponse.json({ error: "Planet not found" }, { status: 404 });
    }

    const updatedPlanet = {
      id,
      name,
      description,
      imageURL
    };

    planets[planetIndex] = updatedPlanet;

    return NextResponse.json(updatedPlanet);

  } catch (error) {
    console.error("PUT Error:", error);
    return NextResponse.json({ error: "Invalid JSON body or server error" }, { status: 400 });
  }
}


// DELETE
export async function DELETE(req: NextRequest) {
  try {
    const body = await req.json();
    console.log("DELETE /api/planets body received:", body);
    const id = Number(body.id);

    if (!id) {
      console.warn("DELETE /api/planets: Missing id");
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const planetIndex = planets.findIndex(p => p.id === id);

    if (planetIndex === -1) {
      console.warn(`DELETE /api/planets: Planet with id ${id} not found`);
      return NextResponse.json({ error: "Planet not found" }, { status: 404 });
    }

    const deletedPlanet = planets.splice(planetIndex, 1)[0];
    console.log("DELETE /api/planets: Planet deleted:", deletedPlanet);

    return NextResponse.json({ message: "Planet deleted", deletedPlanet });

  } catch (error) {
    console.error("DELETE /api/planets Error:", error);
    return NextResponse.json({ error: "Invalid JSON body or server error" }, { status: 400 });
  }
}
