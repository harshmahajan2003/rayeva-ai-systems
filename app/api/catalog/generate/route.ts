import { NextRequest, NextResponse } from "next/server";
import { generateCategory } from "@/lib/ai-service";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
    try {
        const product = await req.json();

        // Call AI Service
        const aiData = await generateCategory(product);

        // Save to Mock DB (using the provided ID or creating a new one)
        const productId = product.id || "1";
        db.saveCategoryData(productId, aiData);

        return NextResponse.json({
            success: true,
            data: aiData,
            productId
        });
    } catch (error: any) {
        console.error("Catalog Generation Error:", error);
        return NextResponse.json({
            success: false,
            error: error.message || "Failed to generate categories"
        }, { status: 500 });
    }
}
