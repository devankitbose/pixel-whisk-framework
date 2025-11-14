import { PW_Config } from "./config.js";
import { PW_Log } from "./log.js";
import { PW_DOM } from "./utils/dom.js";

// Components
import { PW_Component_Empty } from "./components/empty.js";

export const PW_Framework = {
  components: {
    empty: PW_Component_Empty,
  },

  init() {
    PW_Log.info("Pixel Whisk Framework Started");

    const selector = `[${PW_Config.attribute}]`;
    const elements = PW_DOM.qsa(selector);

    elements.forEach((el) => {
      const compName = el.getAttribute(PW_Config.attribute);

      if (!this.components[compName]) {
        PW_Log.warn(`Component not found: ${compName}`);
        return;
      }

      this.components[compName].init(el);
    });
  },
};
