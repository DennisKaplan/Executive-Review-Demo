export const behavior = {
  label: "Slow scene tour",
  mounts: ["scene-slides-footer", "selected-center"],
  config: { holdMs: 9000, transitionMs: 2200, centerLayerId: "18c7da9c0a7-layer-88" }
};

export default async function install(app) {
  const mount = app.getMount("scene-slides-footer");
  await app.map.load();
  const slides = app.map.presentation?.slides?.toArray?.() || [];
  app.assert(slides.length > 0, "This scene has no saved viewpoints to tour.");

  const root = document.createElement("div");
  root.className = "slow-tour-layout";
  const status = document.createElement("p");
  status.className = "slow-tour-status";
  status.textContent = "Choose Play for a gentle tour of the saved scene viewpoints.";
  const controls = document.createElement("div");
  const play = document.createElement("calcite-button");
  play.textContent = "Play slow tour";
  play.iconStart = "play";
  const stop = document.createElement("calcite-button");
  stop.textContent = "Stop";
  stop.iconStart = "square";
  stop.appearance = "outline";
  stop.disabled = true;
  controls.append(play, stop);

  const list = document.createElement("calcite-list");
  list.className = "slow-tour-list";
  list.scale = "s";
  list.selectionMode = "single";
  for (const slide of slides) {
    const item = document.createElement("calcite-list-item");
    item.label = slide.title?.text || "Scene viewpoint";
    item.description = "Fly to this viewpoint";
    item.value = slide.id;
    list.append(item);
  }
  const controlColumn = document.createElement("div");
  controlColumn.className = "slow-tour-controls";
  controlColumn.append(status, controls);
  const viewpointsColumn = document.createElement("div");
  viewpointsColumn.className = "slow-tour-viewpoints";
  viewpointsColumn.append(list);
  root.append(controlColumn, viewpointsColumn);
  mount.replaceChildren(root);

  let canceled = false;
  let running = false;
  let tourHighlight = null;
  const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

  async function selectCenterInView() {
    const layer = app.layers[app.config.centerLayerId];
    app.assert(layer, "Shopping Centers layer is unavailable for the tour.");
    await layer.load();
    const query = layer.createQuery();
    query.geometry = app.view.extent;
    query.spatialRelationship = "intersects";
    query.outFields = [layer.objectIdField, "Site_Name", "City", "State", "MSA", "LeaseRevenue", "Gross_GLA", "OccRate_CY3", "TenantCountCY5", "MEDHINC_CY", "DPOP_CY", "TSEGCODE", "TSEGNAME"];
    query.orderByFields = ["LeaseRevenue DESC"];
    query.num = 1;
    query.returnGeometry = false;
    const { features } = await layer.queryFeatures(query);
    const feature = features[0];
    if (!feature) return null;
    const layerView = await app.view.whenLayerView(layer);
    tourHighlight?.remove();
    tourHighlight = layerView.highlight(feature.getObjectId());
    const a = feature.attributes;
    const panel = app.getMount("selected-center");
    const header = document.createElement("div");
    header.className = "center-detail-header";
    const eyebrow = document.createElement("span");
    eyebrow.className = "center-detail-eyebrow";
    eyebrow.textContent = "Tour spotlight";
    const title = document.createElement("h3");
    title.textContent = a.Site_Name || "Shopping center";
    const location = document.createElement("p");
    location.className = "center-detail-location";
    location.textContent = [a.City, a.State, a.MSA].filter(Boolean).join(" · ");
    header.append(eyebrow, title, location);
    const list = document.createElement("dl");
    list.className = "center-detail-grid";
    const values = [
      ["Lease revenue", a.LeaseRevenue == null ? null : `$${Number(a.LeaseRevenue).toLocaleString()}`, "financial"],
      ["Gross leasable area", a.Gross_GLA == null ? null : `${Number(a.Gross_GLA).toLocaleString()} sq ft`, "property"],
      ["Occupancy rate", a.OccRate_CY3 == null ? null : `${a.OccRate_CY3}%`, "property"],
      ["Tenant count", a.TenantCountCY5, "property"],
      ["Median household income", a.MEDHINC_CY == null ? null : `$${Number(a.MEDHINC_CY).toLocaleString()}`, "market"],
      ["Daytime population", a.DPOP_CY == null ? null : Number(a.DPOP_CY).toLocaleString(), "market"],
      ["Dominant tapestry", [a.TSEGCODE, a.TSEGNAME].filter(Boolean).join(" — ") || null, "tapestry"]
    ];
    for (const [label, value, kind] of values) {
      const metric = document.createElement("div");
      metric.className = `center-metric center-metric-${kind}`;
      const term = document.createElement("dt");
      term.textContent = label;
      const definition = document.createElement("dd");
      definition.textContent = value == null ? "Not reported" : String(value);
      metric.append(term, definition);
      list.append(metric);
    }
    panel.replaceChildren(header, list);
    return a.Site_Name || "selected center";
  }

  async function applySlide(slide) {
    status.textContent = `Moving to ${slide.title?.text || "scene viewpoint"}…`;
    await slide.applyTo(app.view, { duration: app.config.transitionMs });
    const centerName = await selectCenterInView();
    status.textContent = centerName
      ? `${slide.title?.text || "Scene viewpoint"} — showing ${centerName} for 9 seconds.`
      : `${slide.title?.text || "Scene viewpoint"} — no shopping center found in view.`;
  }

  async function runTour() {
    if (running) return;
    running = true;
    canceled = false;
    play.disabled = true;
    stop.disabled = false;
    try {
      for (const slide of slides) {
        if (canceled) break;
        await applySlide(slide);
        await delay(app.config.holdMs);
      }
      status.textContent = canceled ? "Tour stopped." : "Tour complete. Choose Play slow tour to run it again.";
    } catch (error) {
      status.textContent = "The scene tour could not continue.";
      app.reportError(error);
    } finally {
      running = false;
      play.disabled = false;
      stop.disabled = true;
    }
  }

  const onPlay = () => void runTour();
  const onStop = () => { canceled = true; };
  const onListChange = async (event) => {
    const selected = event.target.selectedItems?.[0];
    const slide = slides.find((candidate) => candidate.id === selected?.value);
    if (!slide || running) return;
    try { await applySlide(slide); } catch (error) { app.reportError(error); }
  };
  play.addEventListener("click", onPlay);
  stop.addEventListener("click", onStop);
  list.addEventListener("calciteListChange", onListChange);
  app.onCleanup(() => {
    canceled = true;
    tourHighlight?.remove();
    play.removeEventListener("click", onPlay);
    stop.removeEventListener("click", onStop);
    list.removeEventListener("calciteListChange", onListChange);
    root.remove();
  });
}
