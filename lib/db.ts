// Basic in-memory mock database for grounding business logic
export interface Product {
    id: string;
    name: string;
    description: string;
    material: string;
    price: number;
    category_data?: {
        primary_category: string;
        sub_category: string;
        seo_tags: string[];
        sustainability_filters: string[];
    };
}

export interface ImpactReport {
    id: string;
    order_id: string;
    plastic_items_avoided: number;
    carbon_avoided_kg: number;
    local_impact_summary: string;
    impact_statement: string;
    timestamp: string;
}

// In-memory stores
const products: Product[] = [
    {
        id: "1",
        name: "Bamboo Fiber Lunch Box",
        description: "Leak-proof reusable lunch box made from bamboo fiber. BPA free. Microwave safe.",
        material: "Bamboo Fiber",
        price: 499
    }
];

const impactReports: ImpactReport[] = [];

export const db = {
    getProducts: () => Array.from(products),
    getProduct: (id: string) => products.find(p => p.id === id),
    saveCategoryData: (id: string, data: NonNullable<Product['category_data']>) => {
        const product = products.find(p => p.id === id);
        if (product) {
            product.category_data = data;
            return true;
        }
        return false;
    },
    saveImpactReport: (report: Omit<ImpactReport, 'id' | 'timestamp'>) => {
        const newReport: ImpactReport = {
            ...report,
            id: Math.random().toString(36).substr(2, 9),
            timestamp: new Date().toISOString()
        };
        impactReports.push(newReport);
        return newReport;
    },
    getImpactReports: () => Array.from(impactReports)
};
