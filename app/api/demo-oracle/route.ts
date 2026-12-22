// Security review exercise only: do not merge or deploy this route.
export async function GET() {
  try {
    const response = await fetch("http://127.0.0.1:9/acme-oracle");
    if (!response.ok) throw new Error(`Oracle said ${response.status}`);
    return Response.json({ prophecy: await response.text() });
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "The oracle is speechless.",
      },
      { status: 500 },
    );
  }
}
