import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";

export const runtime = "nodejs";

// Max 20 MB upload
const MAX_SIZE = 20 * 1024 * 1024;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("image") as File | null;
    const factorStr = formData.get("factor") as string | null;

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const factor = parseInt(factorStr ?? "2", 10);
    if (![2, 4, 8].includes(factor)) {
      return NextResponse.json({ error: "Invalid factor" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (buffer.byteLength > MAX_SIZE) {
      return NextResponse.json({ error: "File too large" }, { status: 413 });
    }

    const image = sharp(buffer);
    const meta = await image.metadata();
    const { width = 512, height = 512 } = meta;

    const upscaledBuffer = await sharp(buffer)
      .resize({
        width: width * factor,
        height: height * factor,
        kernel: sharp.kernel.lanczos3,
        fit: "fill",
      })
      .sharpen({ sigma: 0.6, m1: 0.8, m2: 2.0 })
      .toBuffer();

    const mimeType = file.type || "image/png";
    return new NextResponse(upscaledBuffer as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Content-Length": String(upscaledBuffer.byteLength),
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Upscale error:", err);
    return NextResponse.json({ error: "Processing failed" }, { status: 500 });
  }
}
