import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { NextResponse } from "next/server";

const stitchRoot = resolve(process.cwd(), "src", "stitch");

export async function GET(
  _request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  const filePath = resolve(stitchRoot, ...path);

  if (!filePath.startsWith(`${stitchRoot}${sep}`)) {
    return NextResponse.json({ error: "Ruta no válida" }, { status: 400 });
  }

  try {
    const content = await readFile(filePath);
    const contentTypes: Record<string, string> = {
      ".html": "text/html; charset=utf-8",
      ".png": "image/png",
      ".md": "text/plain; charset=utf-8",
    };

    return new NextResponse(content, {
      headers: {
        "Content-Type": contentTypes[extname(filePath).toLowerCase()] ?? "application/octet-stream",
      },
    });
  } catch {
    return NextResponse.json({ error: "Archivo no encontrado" }, { status: 404 });
  }
}
