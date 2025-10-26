// types (put these above your component or in a shared types.ts file)
export interface LineItem {
    id: string;
    name: string;
    qty: number;
    completed: boolean;
    remarks?: string;
    update?: boolean
}

export interface Area {
    id: string;
    name: string;
    lineItems: LineItem[];
    update?: boolean
}

export interface Flat {
    id: string;
    name: string;
    code?: string;
    areas: Area[];
    update?: boolean
}

export interface Floor {
    id: string;
    name: string;
    flats: Flat[];
    update?: boolean
}
