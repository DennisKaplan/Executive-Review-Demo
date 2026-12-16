// The app API of ArcGIS Experience Builder AI. This file is replaced when the
// app's runtime files are updated, so do not edit it.

/** What `export const behavior` declares in a file under `src/behaviors/`. Nova reads it without running the file, so it must be a literal object. */
interface NovaBehavior {
  /** A short name for the behavior. */
  label?: string;
  /** Ids of the `customMount` blocks in `app.json` that this behavior fills. */
  mounts?: string[];
  /** Map clicks that call one of the behavior's actions. */
  interactions?: NovaBehaviorInteraction[];
  /** Ids of the layers this behavior creates. A `feature-click` on its own layer must list it. */
  ownedLayerIds?: string[];
  /** Values the behavior reads as `app.config`. */
  config?: Record<string, unknown>;
}

interface NovaBehaviorInteraction {
  id: string;
  trigger: { type: 'map-click' } | { type: 'feature-click'; layerId: string };
  /** The action the behavior registers with `app.actions.register`. */
  actionId: string;
}

interface NovaActionRegistration {
  remove(): void;
}

interface NovaActions {
  register<Input = unknown, Result = unknown>(
    actionId: string,
    handler: (input: Input) => Promise<Result> | Result
  ): NovaActionRegistration;
  invoke<Input = unknown, Result = unknown>(actionId: string, input: Input): Promise<Result>;
  has(actionId: string): boolean;
  list(): string[];
}

interface NovaResultLayerOptions {
  /** A stable layer id. List it in `ownedLayerIds` when a `feature-click` targets the layer. */
  id: string;
  title?: string;
  geometryType: 'point' | 'multipoint' | 'polyline' | 'polygon';
  /** Attribute fields beside the object id, in the SDK's `Field` JSON form. */
  fields?: Array<Record<string, unknown>>;
  /** Defaults to `OBJECTID`. */
  objectIdField?: string;
  renderer?: any;
  popupTemplate?: any;
}

interface NovaResultLayer {
  /** The client-side `FeatureLayer`, for queries, `fullExtent` and view navigation. */
  layer: any;
  /** Replaces every feature of the layer. A feature is a `Graphic` or `{ geometry, attributes }`. The runtime assigns the object ids. */
  replaceFeatures(
    features: readonly Record<string, unknown>[]
  ): Promise<{ added: number; removed: number }>;
  clear(): Promise<{ removed: number }>;
}

interface NovaObjects {
  /** The `Graphic` of each feature, in `featureIds` order. Rejects when one is missing. */
  getFeatures(layerId: string, featureIds: readonly (string | number)[]): Promise<readonly any[]>;
  /** The saved `Graphic` of each id, in `graphicIds` order. Rejects when one is missing. */
  getGraphics(graphicIds: readonly string[]): Promise<readonly any[]>;
}

interface NovaMedia {
  /** Saves a `MediaLayer` with one `ImageElement` placed by a `ControlPointsGeoreference`, so it stays when the App opens again. */
  save(layer: any): Promise<{ layerId: string; url: string; savedTo: 'output' | 'browser' }>;
  /** Removes a saved `MediaLayer`, given as the layer or its id. */
  remove(layer: any): Promise<{ layerId: string; removedFrom: 'output' | 'browser' }>;
}

/**
 * The one argument of a behavior's default export. Type it with a JSDoc `@param {NovaApp} app` on
 * `export default async function install(app)`.
 *
 * The page belongs to Nova: regions, blocks and widgets come from `app.json`, and the look from the
 * App's `design/` folder. A behavior fills the mounts it declared, registers actions, and registers
 * a cleanup for everything it adds.
 */
interface NovaApp {
  metadata: {
    version: string;
    kind: string;
    appId: string;
    title: string;
    subtitle?: string;
    template: string;
    preset: string;
  };
  /** This behavior's id, its file name without `.js`. */
  behaviorId: string;
  /** The `config` of its `export const behavior`. */
  config: Readonly<Record<string, unknown>>;
  /** A frozen copy of `app.json`. */
  document: any;
  portalUrl?: string;
  /** The SDK `Map` or `WebMap`. */
  map: any;
  /** The SDK `MapView` or `SceneView`. */
  view: any;
  /** The map's layers by id. */
  layers: Record<string, any>;
  inspect(): Record<string, unknown>;
  /** Loads an SDK module by its id, such as `@arcgis/core/rest/query.js`. */
  import(moduleId: string): Promise<any>;
  theme: {
    /** The mode the page shows now. A viewer may have switched it from the App's own mode. */
    readonly current: 'light' | 'dark';
    /** The accent color as `#rrggbb`, for content drawn outside CSS, such as a canvas. */
    readonly accentColor: string;
    /** Shows the page in this mode and keeps the viewer's choice in their browser for this App. */
    set(mode: 'light' | 'dark'): void;
    /**
     * Calls `listener` when the page changes mode, for content drawn outside CSS. Returns a function
     * that stops it; the listener also stops when the behavior is removed or installed again.
     */
    onChange(listener: (mode: 'light' | 'dark') => void): () => void;
  };
  actions: NovaActions;
  objects: NovaObjects;
  /** The element of a `customMount` block the behavior declared. */
  getMount(blockId: string): HTMLElement;
  /** Creates a client-side `FeatureLayer` that this behavior owns. */
  createResultLayer(options: NovaResultLayerOptions): Promise<NovaResultLayer>;
  media: NovaMedia;
  setStatus(message: string): void;
  reportError(error: unknown): void;
  /** Runs when the behavior is removed or installed again. */
  onCleanup(callback: () => Promise<void> | void): void;
  assert(condition: unknown, message: string): asserts condition;
}
