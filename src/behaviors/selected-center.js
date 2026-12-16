export const behavior = {
  label: "Shopping center details",
  mounts: ["selected-center"],
  interactions: [
    {
      id: "shopping-center-click",
      trigger: { type: "feature-click", layerId: "18c7da9c0a7-layer-88" },
      actionId: "show-shopping-center-details"
    }
  ],
  config: { layerId: "18c7da9c0a7-layer-88" }
};

export default async function install(app) {
  const panel = app.getMount("selected-center");
  const intro = document.createElement("p");
  intro.textContent = "Select a shopping center in the scene to review its acquisition metrics.";
  panel.replaceChildren(intro);

  let request = 0;
  async function showDetails(graphic) {
    const current = ++request;
    const loading = document.createElement("p");
    loading.textContent = "Loading center details…";
    panel.replaceChildren(loading);
    try {
      const layer = app.layers[app.config.layerId];
      await layer.load();
      const query = layer.createQuery();
      query.objectIds = [graphic.getObjectId()];
      query.outFields = ["Site_Name", "City", "State", "MSA", "Rank", "LeaseRevenue", "Gross_GLA", "OccRate_CY3", "TenantCountCY5", "MEDHINC_CY", "DPOP_CY", "TSEGCODE", "TSEGNAME"];
      query.returnGeometry = false;
      const { features } = await layer.queryFeatures(query);
      if (current !== request) return;
      const feature = features[0];
      if (!feature) {
        const empty = document.createElement("p");
        empty.textContent = "No details are available for this center.";
        panel.replaceChildren(empty);
        return;
      }
      const a = feature.attributes;
      const header = document.createElement("div");
      header.className = "center-detail-header";
      const eyebrow = document.createElement("span");
      eyebrow.className = "center-detail-eyebrow";
      eyebrow.textContent = "Selected asset";
      const title = document.createElement("h3");
      title.textContent = a.Site_Name || "Shopping center";
      const location = document.createElement("p");
      location.className = "center-detail-location";
      location.textContent = [a.City, a.State, a.MSA].filter(Boolean).join(" · ");
      header.append(eyebrow, title, location);

      const list = document.createElement("dl");
      list.className = "center-detail-grid";
      const values = [
        ["Portfolio rank", a.Rank, "rank"],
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
    } catch (error) {
      if (current === request) {
        const message = document.createElement("p");
        message.textContent = "Center details are unavailable.";
        panel.replaceChildren(message);
      }
      app.reportError(error);
      throw error;
    }
  }

  app.actions.register("show-shopping-center-details", async ({ graphic }) => {
    await showDetails(graphic);
  });

  let disposed = false;
  async function initializeMainViewAndCenter() {
    try {
      await app.map.load();
      const mainView = app.map.presentation?.slides?.toArray?.()
        .find((slide) => slide.title?.text === "Main View");
      if (mainView) {
        await mainView.applyTo(app.view, { duration: 0 });
      }
      const reactiveUtils = await app.import("esri/core/reactiveUtils");
      await reactiveUtils.whenOnce(() => app.view.stationary);
      if (disposed) return;
      const layer = app.layers[app.config.layerId];
      await layer.load();
      const query = layer.createQuery();
      query.geometry = app.view.extent;
      query.spatialRelationship = "intersects";
      query.outFields = [layer.objectIdField, "Site_Name"];
      query.returnGeometry = true;
      query.num = 1000;
      const { features } = await layer.queryFeatures(query);
      const center = app.view.center;
      const nearest = features.reduce((best, feature) => {
        if (!feature.geometry) return best;
        if (!best?.geometry) return feature;
        const dx = feature.geometry.x - center.x;
        const dy = feature.geometry.y - center.y;
        const bestDx = best.geometry.x - center.x;
        const bestDy = best.geometry.y - center.y;
        return dx * dx + dy * dy < bestDx * bestDx + bestDy * bestDy ? feature : best;
      }, null);
      if (nearest && !disposed) {
        await showDetails(nearest);
      }
    } catch (error) {
      if (!disposed) app.reportError(error);
    }
  }
  void initializeMainViewAndCenter();

  app.onCleanup(() => {
    disposed = true;
    panel.replaceChildren();
  });
}
