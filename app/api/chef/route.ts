export async function POST(req: Request) {
  const { message } = await req.json();

  const text = message.toLowerCase();

  let result = "";

  if (text.includes("brownie")) {
    result = `
🍽 Brownies Veganos Proteicos

🥑 Ingredientes:
- 2 plátanos maduros
- 3 cdas cacao amargo
- 1 taza avena
- 2 cdas mantequilla de maní

👨‍🍳 Preparación:
1. Mezcla todos los ingredientes
2. Hornea 20-25 min a 180°C
3. Deja enfriar y corta

💪 Macros:
- proteína: 12g
- calorías: 220

⏱ 25 min

🎥 TikTok:
“brownies fitness sin azúcar”
    `;
  } else if (text.includes("pasta")) {
    result = `
🍝 Pasta Vegana Fitness

🥑 Ingredientes:
- pasta integral
- tomate natural
- ajo
- espinaca

👨‍🍳 Preparación:
1. Cocina la pasta
2. Saltea verduras
3. Mezcla todo

💪 Macros: balanceados

⏱ 20 min

🎥 TikTok: “pasta vegana rápida fitness”
    `;
  } else {
    result = `
🍽 Receta Vegana Fitness

🥑 Ingredientes:
- vegetales frescos
- proteína vegetal
- especias

👨‍🍳 Preparación:
1. Cocina base
2. Mezcla ingredientes
3. Sirve

💪 Macros equilibrados

⏱ 20-30 min

🎥 TikTok:
“receta vegana rápida para fitness”
    `;
  }

  return Response.json({
    result,
  });
}