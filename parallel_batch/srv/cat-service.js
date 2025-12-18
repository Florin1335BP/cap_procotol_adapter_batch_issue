const cds = require("@sap/cds");
const { setTimeout } = require("node:timers/promises");

module.exports = class CatalogService extends cds.ApplicationService {
  init() {
    const { Books } = cds.entities("CatalogService");

    this.on("READ", Books, async (req) => {
      await setTimeout(2000);
      req.reply([]);
    });

    return super.init();
  }
};
