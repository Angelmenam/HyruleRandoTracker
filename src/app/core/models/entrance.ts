interface Region {
    id: string;
    name: string;
    locationList: Location[];
}

interface Location {
    entranceList: Entrance[];
}

export interface Entrance{
    hex_id: string;
    name: string;
    description: string;
    entranceType: EntranceType;
}

type EntranceType = "overworld" | "interior" | "specialInterior";