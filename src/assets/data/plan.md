src/
├── app/
│   ├── core/                   # Singleton services (LocalStorage, State)
│   │   ├── services/
│   │   │   ├── local-storage.service.ts
│   │   │   └── tracker-state.service.ts
│   │   └── models/             # Interfaces for Entrances and Connections
│   │       └── entrance.model.ts
│   ├── features/               # Feature-specific modules/components
│   │   ├── entrance-list/      # Lists all available/randomized entrances
│   │   │   ├── entrance-list.component.ts
│   │   │   └── entrance-list.component.html
│   │   └── connection-manager/ # UI to link two entrances together
│   │       ├── connection-manager.component.ts
│   │       └── connection-manager.component.html
│   ├── shared/                 # Reusable UI components (buttons, cards, search bars)
│   │   └── components/
│   │       └── search-bar/
│   └── app.routes.ts           # Simple routing for the tracker
├── assets/                     # Zelda game data (JSON with entrance names/locations)
│   └── data/
│       └── ocarina-of-time-entrances.json
└── styles/                     # Global styles and Zelda-themed CSS


export interface Entrance {
  id: string;             // Unique slug like 'kokiri-forest-to-lost-woods'
  name: string;           // Human-readable name
  region: string;         // 'Kokiri Forest', 'Death Mountain', etc.
  type: EntranceType;     // Use a union type for better safety
  isReverse?: boolean;    // To track if it's a one-way entrance (like owl drops)
}

// Using a Union Type for fixed categories
export type EntranceType = 'Dungeon' | 'Grotto' | 'House' | 'Overworld' | 'Warp';
export interface EntranceConnection {
  exteriorId: string;     // ID of the physical door you walked into
  connectedToId: string;  // ID of the interior/room you ended up in
  isDecoupled: boolean;   // True if going back leads somewhere different
  lastUpdated: number;    // Timestamp for sync/local storage purposes
}
export interface TrackerState {
  gameTitle: string;                // e.g., "Ocarina of Time"
  connections: EntranceConnection[];
  settings: {
    showChecked: boolean;
    isEntranceShuffle: boolean;
  };
}
// Inside your TrackerStateService
getEntrances(): Observable<GameData> {
  return this.http.get<GameData>('assets/data/entrances.json');
}
{
  "meta": {
    "game": "Zelda Randomizer",
    "regions": ["Forest", "Castle", "Kakariko", "Hyrule Field", "Death Mountain", "Zora's Domain", "Gerudo Valley"]
  },
  "scenes": [
    {
      "sceneName": "Lake Hylia",
      "region": "Hyrule Field",
      "entrances": [
        {
          "id": "0x0328",
          "spoilerLogId": "Lake Hylia -> Zora's Domain",
          "name": "Warp to Zora's Domain in Lake Hylia",
          "type": "Overworld",
          "description": "Entrance located underwater on the Southwest of the lake. Only available as Child, with the Silver scale."
        },
        {
          "id": "0x0486",
          "spoilerLogId": "Lake Hylia -> Water Temple",
          "name": "Water Temple",
          "type": "Dungeon",
          "description": "Located at the bottom of the lake. Requires Iron Boots and Hookshot."
        },
        {
          "id": "0x045F",
          "spoilerLogId": "Lake Hylia -> Fishing Hole",
          "name": "Fishing Pond",
          "type": "Interior",
          "description": "The building on the isolated island in the center of the lake."
        },
        {
          "id": "0x01E9",
          "spoilerLogId": "Lake Hylia -> Lab",
          "name": "Lakeside Laboratory",
          "type": "Interior",
          "description": "Building located on the shore near the bridge."
        },
        {
          "id": "0x03CC",
          "spoilerLogId": "Lake Hylia -> Grave Hole",
          "name": "Hole under gravestone",
          "type": "Grave",
          "description": "Hidden grotto found by pulling the gravestone near the lab."
        },
        {
          "id": "0x0211",
          "spoilerLogId": "Lake Hylia -> Owl Drop",
          "name": "Owl over gravestone",
          "type": "Owl Exit",
          "description": "One-way exit from the top of the lake using Kaepora Gaebora."
        }
      ]
    },
    {
      "sceneName": "Goron City",
      "region": "Death Mountain",
      "entrances": [
        {
          "id": "0x0164",
          "spoilerLogId": "Goron City -> DMC",
          "name": "Goron City to Death Mountain Crater",
          "type": "Overworld",
          "description": "Back exit located behind the boulders on the top floor."
        }
      ]
    }
  ]
}

export interface Location {
  locationName: string;
  sceneId: string;
  entrances: Entrance[];
}

export interface Region {
  regionName: string;
  locations: { [key: string]: Location };
}
