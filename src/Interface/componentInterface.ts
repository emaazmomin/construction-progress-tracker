import type { Area, Flat, Floor } from "./layoutInterface";

export interface LayoutProps {
    layoutData: Floor[];
    setLayout: React.Dispatch<React.SetStateAction<Floor[]>>;
    update: boolean;
}

export interface ChildFlatsProps {
    flats: Flat[];
}

export interface ChildAreasProps {
    areas: Area[];
}

