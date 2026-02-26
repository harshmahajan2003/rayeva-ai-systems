import { NextRequest, NextResponse } from "next/server";
import { generateImpact } from "@/lib/ai-service";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
    try {
        const { orderItems } = await req.json();

        if (!orderItems || !orderItems.length) {
            throw new Error("Order items are required");
        }

        // --- Business Logic Grounding (Hardcoded Math) ---
        let plasticAvoided = 0;
        let carbonAvoided = 0;

        orderItems.forEach((item: any) => {
            const name = (item.name || "").toLowerCase();
            if (name.includes("lunch box") || name.includes("container")) {
                plasticAvoided += item.quantity;
                carbonAvoided += item.quantity * 0.02;
            } else if (name.includes("straw")) {
                plasticAvoided += item.quantity;
                carbonAvoided += item.quantity * 0.001;
            }
        });

        // Call AI Service with pre-calculated numbers for Statement Generation
        const impactData = await generateImpact(orderItems, {
            plasticAvoided: Math.round(plasticAvoided),
            carbonAvoided: Number(carbonAvoided.toFixed(3))
        });

        // Save to Mock DB
        const report = db.saveImpactReport({
            order_id: `ORD-${Math.floor(Math.random() * 10000)}`,
            ...impactData
        });

        return NextResponse.json({
            success: true,
            data: report
        });
    } catch (error: any) {
        console.error("Impact Generation Error:", error);
        return NextResponse.json({
            success: false,
            error: error.message || "Failed to generate impact report"
        }, { status: 500 });
    }
}

export async function GET() {
    const reports = db.getImpactReports();
    return NextResponse.json({ success: true, data: reports });
}
