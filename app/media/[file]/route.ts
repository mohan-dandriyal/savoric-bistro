import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET(_request: Request, { params }: RouteContext<"/media/[file]">) {
  const { file } = await params;
  if (!/^photo-\d+-[a-f0-9]+\.jpg$/.test(file)) {
    return new Response(null, { status: 404 });
  }

  try {
    const image = await readFile(path.join(process.cwd(), "assets", "photos", file));
    return new Response(new Uint8Array(image), {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return new Response(null, { status: 404 });
    }
    throw error;
  }
}
